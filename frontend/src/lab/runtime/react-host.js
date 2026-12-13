/* react-host.js — runs a React lab inside the preview <iframe>.
 * 1. Each lab file is compiled with Babel (JSX → React.createElement, import/export → CommonJS).
 * 2. A tiny require() connects them: 'react', 'react-dom/client', 'react-router-dom', './OtherFile', './styles.css'.
 * 3. The entry file's default export (usually App) is rendered into #root.
 * BrowserRouter is swapped for a MemoryRouter so routing works inside the preview; the current path is
 * reported to the lab page, which shows it in a small address bar.
 */
(function () {
  'use strict';
  var CHANNEL = window.__LAB_CHANNEL__;
  var FILES = window.__LAB_FILES__ || {};
  var ENTRY = window.__LAB_ENTRY__;

  function post(msg) {
    msg.source = 'wcc-lab';
    msg.channel = CHANNEL;
    parent.postMessage(msg, '*');
  }

  function showOverlay(title, detail) {
    var el = document.getElementById('lab-error-overlay');
    if (!el) {
      el = document.createElement('div');
      el.id = 'lab-error-overlay';
      document.body.appendChild(el);
    }
    el.innerHTML = '';
    var h = document.createElement('strong');
    h.textContent = title;
    var pre = document.createElement('pre');
    pre.textContent = detail;
    el.appendChild(h);
    el.appendChild(pre);
  }

  if (typeof React === 'undefined' || typeof ReactDOM === 'undefined' || typeof Babel === 'undefined') {
    showOverlay('Preview libraries could not load', 'React, ReactDOM and Babel are loaded from a CDN. Check your internet connection and press Run again.');
    post({ type: 'console', level: 'error', text: 'Could not load React/Babel from the CDN — check your connection.' });
    return;
  }

  // Use the client entry point quietly (React 18 UMD build).
  try {
    ReactDOM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.usingClientEntryPoint = true;
  } catch (e) { /* ignore */ }

  // ---- Router: BrowserRouter → MemoryRouter + location reporting -------------------------------
  var RouterLib = window.ReactRouterDOM || null;
  var routerShim = null;
  if (RouterLib) {
    var h = React.createElement;
    var LocationReporter = function () {
      var location = RouterLib.useLocation();
      var navigate = RouterLib.useNavigate();
      React.useEffect(function () {
        post({ type: 'location', path: location.pathname + location.search + location.hash });
      }, [location]);
      React.useEffect(function () {
        function onMsg(e) {
          var d = e.data;
          if (!d || d.source !== 'wcc-lab-parent') return;
          if (d.type === 'navigate') navigate(d.to);
        }
        window.addEventListener('message', onMsg);
        return function () { window.removeEventListener('message', onMsg); };
      }, [navigate]);
      return null;
    };
    var PreviewRouter = function (props) {
      return h(
        RouterLib.MemoryRouter,
        { initialEntries: ['/'], future: { v7_startTransition: true, v7_relativeSplatPath: true } },
        h(LocationReporter),
        props.children
      );
    };
    routerShim = Object.assign({}, RouterLib, { BrowserRouter: PreviewRouter, HashRouter: PreviewRouter });
  }

  // ---- Module system ----------------------------------------------------------------------------
  function normalize(p) {
    var out = [];
    String(p).split('/').forEach(function (part) {
      if (!part || part === '.') return;
      if (part === '..') out.pop();
      else out.push(part);
    });
    return out.join('/');
  }
  function dirname(p) {
    var i = p.lastIndexOf('/');
    return i === -1 ? '' : p.slice(0, i);
  }
  function resolve(fromDir, req) {
    var base = normalize((fromDir ? fromDir + '/' : '') + req);
    var cands = [base, base + '.jsx', base + '.js', base + '/index.jsx', base + '/index.js'];
    for (var i = 0; i < cands.length; i++) if (cands[i] in FILES) return cands[i];
    return null;
  }

  // import.meta.env (Vite): VITE_* values from the lab's .env file, plus MODE / DEV / PROD
  var importMetaEnv = { MODE: 'development', DEV: true, PROD: false, BASE_URL: '/' };
  ['.env', '.env.development', '.env.local'].forEach(function (name) {
    if (!(name in FILES)) return;
    String(FILES[name]).split(/\r?\n/).forEach(function (line) {
      var t = line.trim();
      if (!t || t.charAt(0) === '#' || t.indexOf('=') === -1) return;
      var k = t.slice(0, t.indexOf('=')).trim();
      var v = t.slice(t.indexOf('=') + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
      if (k.indexOf('VITE_') === 0) importMetaEnv[k] = v; // only VITE_ variables reach the browser
    });
  });

  // chart.js + a small react-chartjs-2 (<Bar />, <Line />, <Pie />, <Doughnut />) when the lab uses charts
  function chartModules() {
    if (typeof window.Chart === 'undefined') return {};
    var ChartJS = window.Chart;
    var chartjs = { __esModule: true, Chart: ChartJS, default: ChartJS };
    ['CategoryScale', 'LinearScale', 'BarElement', 'LineElement', 'PointElement', 'ArcElement', 'Title', 'Tooltip', 'Legend', 'Filler'].forEach(function (k) {
      chartjs[k] = ChartJS[k];
    });
    function makeChart(type) {
      return function ChartComponent(props) {
        var ref = React.useRef(null);
        React.useEffect(function () {
          var chart = new ChartJS(ref.current, { type: type, data: props.data, options: props.options });
          return function () { chart.destroy(); };
        }, [props.data, props.options]);
        return React.createElement('canvas', { ref: ref, role: 'img', 'aria-label': type + ' chart' });
      };
    }
    return {
      'chart.js': chartjs,
      'react-chartjs-2': { __esModule: true, Bar: makeChart('bar'), Line: makeChart('line'), Pie: makeChart('pie'), Doughnut: makeChart('doughnut') },
    };
  }

  var cache = {};
  var BUILTINS = {
    react: Object.assign({ default: React, __esModule: true }, React),
    'react-dom': Object.assign({ default: ReactDOM, __esModule: true }, ReactDOM),
    'react-dom/client': { createRoot: ReactDOM.createRoot, hydrateRoot: ReactDOM.hydrateRoot, __esModule: true },
    'react/jsx-runtime': { __esModule: true },
  };
  Object.assign(BUILTINS, chartModules());
  if (routerShim) {
    BUILTINS['react-router-dom'] = Object.assign({ __esModule: true }, routerShim);
    BUILTINS['react-router'] = BUILTINS['react-router-dom'];
  }

  function makeRequire(fromFile) {
    return function require(req) {
      if (Object.prototype.hasOwnProperty.call(BUILTINS, req)) return BUILTINS[req];
      if (req.charAt(0) === '.' || req.charAt(0) === '/') {
        var file = resolve(dirname(fromFile), req);
        if (!file) {
          throw new Error("Module not found: Can't resolve '" + req + "' in " + fromFile +
            '. Files in this lab: ' + Object.keys(FILES).join(', '));
        }
        return load(file);
      }
      throw new Error("Module not found: '" + req + "' is not available in the lab preview.");
    };
  }

  function load(file) {
    if (cache[file]) return cache[file].exports;
    var module = { exports: {} };
    cache[file] = module;
    if (/\.css$/.test(file)) {
      var style = document.createElement('style');
      style.setAttribute('data-file', file);
      style.textContent = FILES[file];
      document.head.appendChild(style);
      return module.exports;
    }
    if (/\.json$/.test(file)) {
      module.exports = JSON.parse(FILES[file]);
      return module.exports;
    }
    var compiled;
    try {
      // Babel's CommonJS output can't contain import.meta, so point it at our env object first
      var source = String(FILES[file]).replace(/\bimport\.meta\.env\b/g, '__labImportMetaEnv');
      compiled = Babel.transform(source, {
        presets: [['react', { runtime: 'classic' }]],
        plugins: ['transform-modules-commonjs'],
        filename: file,
        sourceType: 'module',
      }).code;
    } catch (err) {
      var e = new SyntaxError(String(err.message).replace(/^unknown:\s*/, '').replace(/^\/?[\w./-]+:\s*/, ''));
      e.labFile = file;
      e.labLine = err.loc ? err.loc.line : null;
      e.frame = err.codeFrame || '';
      delete cache[file];
      throw e;
    }
    var fn = new Function('require', 'module', 'exports', 'React', '__labImportMetaEnv', compiled + '\n//# sourceURL=' + file);
    fn(makeRequire(file), module, module.exports, React, importMetaEnv);
    return module.exports;
  }

  // ---- Error boundary ---------------------------------------------------------------------------
  function ErrorBoundary(props) {
    React.Component.call(this, props);
    this.state = { error: null };
  }
  ErrorBoundary.prototype = Object.create(React.Component.prototype);
  ErrorBoundary.prototype.constructor = ErrorBoundary;
  ErrorBoundary.getDerivedStateFromError = function (error) { return { error: error }; };
  ErrorBoundary.prototype.componentDidCatch = function (error, info) {
    window.__labReportError(error, 'The above error occurred while rendering your components:' +
      (info && info.componentStack ? info.componentStack.split('\n').slice(0, 4).join('\n') : ''));
  };
  ErrorBoundary.prototype.render = function () {
    if (this.state.error) {
      return React.createElement('div', { id: 'lab-error-overlay' },
        React.createElement('strong', null, 'Your component crashed while rendering'),
        React.createElement('pre', null, String(this.state.error && this.state.error.message)));
    }
    return this.props.children;
  };

  // ---- Boot -------------------------------------------------------------------------------------
  try {
    var exports = load(normalize(ENTRY));
    var App = exports.default || exports.App;
    var rootEl = document.getElementById('root');
    if (typeof App === 'function' || (App && typeof App === 'object' && App.$$typeof)) {
      ReactDOM.createRoot(rootEl).render(React.createElement(ErrorBoundary, null, React.createElement(App)));
    } else if (!rootEl.hasChildNodes()) {
      showOverlay('Nothing to show yet', 'Export your top-level component: export default function App() { ... }');
    }
    post({ type: 'booted' });
  } catch (err) {
    var where = err.labFile ? err.labFile + (err.labLine ? ':' + err.labLine : '') : '';
    showOverlay(err.name === 'SyntaxError' ? 'Syntax error' + (where ? ' in ' + where : '') : 'Error', (err.frame || err.message));
    post({
      type: 'console',
      level: 'error',
      text: (err.name || 'Error') + ': ' + err.message + (where && !err.frame ? '  (' + where + ')' : ''),
    });
  }
})();
