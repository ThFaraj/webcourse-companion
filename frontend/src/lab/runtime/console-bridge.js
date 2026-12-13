/* console-bridge.js — injected first into every lab preview <iframe>.
 * Forwards console.log/info/warn/error, uncaught errors and unhandled promise rejections to the
 * lab page (window.parent) with postMessage, so the learner sees them in the Console panel.
 * In HTML previews it also keeps links and form submits from navigating the preview away.
 */
(function () {
  'use strict';
  var CHANNEL = window.__LAB_CHANNEL__;

  // The sandboxed preview has no real origin, so the browser blocks localStorage/sessionStorage there.
  // Give lab code an in-memory stand-in with the same API (it resets when the preview reloads).
  function memoryStorage() {
    var data = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
      setItem: function (k, v) { data[k] = String(v); },
      removeItem: function (k) { delete data[k]; },
      clear: function () { data = {}; },
      key: function (i) { return Object.keys(data)[i] || null; },
      get length() { return Object.keys(data).length; },
    };
  }
  ['localStorage', 'sessionStorage'].forEach(function (name) {
    try {
      window[name].getItem('__lab_probe__');
    } catch (e) {
      try { Object.defineProperty(window, name, { value: memoryStorage(), configurable: true }); } catch (e2) { /* ignore */ }
    }
  });
  var LINE_OFFSET = window.__LAB_LINE_OFFSET__ || 0;
  var MODE = window.__LAB_MODE__;

  function post(msg) {
    msg.source = 'wcc-lab';
    msg.channel = CHANNEL;
    try {
      parent.postMessage(msg, '*');
    } catch (e) {
      parent.postMessage({ source: 'wcc-lab', channel: CHANNEL, type: 'console', level: 'warn', text: '[value could not be displayed]' }, '*');
    }
  }

  function fmt(v, depth, seen) {
    depth = depth || 0;
    seen = seen || [];
    if (v === null) return 'null';
    if (v === undefined) return 'undefined';
    var t = typeof v;
    if (t === 'string') return depth === 0 ? v : JSON.stringify(v);
    if (t === 'number' || t === 'boolean' || t === 'bigint') return String(v) + (t === 'bigint' ? 'n' : '');
    if (t === 'symbol') return v.toString();
    if (t === 'function') return '[Function: ' + (v.name || 'anonymous') + ']';
    if (v instanceof Error) return (v.name || 'Error') + ': ' + v.message;
    if (typeof Element !== 'undefined' && v instanceof Element) {
      var tag = '<' + v.tagName.toLowerCase();
      if (v.id) tag += ' id="' + v.id + '"';
      if (v.className && typeof v.className === 'string') tag += ' class="' + v.className + '"';
      return tag + '>';
    }
    if (typeof NodeList !== 'undefined' && (v instanceof NodeList || v instanceof HTMLCollection)) {
      return (v instanceof NodeList ? 'NodeList' : 'HTMLCollection') + '(' + v.length + ') [' +
        Array.prototype.slice.call(v, 0, 10).map(function (x) { return fmt(x, depth + 1, seen); }).join(', ') + (v.length > 10 ? ', …' : '') + ']';
    }
    if (seen.indexOf(v) !== -1) return '[Circular]';
    if (depth > 4) return Array.isArray(v) ? '[Array]' : '[Object]';
    seen = seen.concat([v]);
    if (v instanceof Date) return v.toISOString();
    if (v instanceof RegExp) return String(v);
    if (v instanceof Map) {
      var mp = [];
      v.forEach(function (val, key) { mp.push(fmt(key, depth + 1, seen) + ' => ' + fmt(val, depth + 1, seen)); });
      return 'Map(' + v.size + ') {' + (mp.length ? ' ' + mp.join(', ') + ' ' : '') + '}';
    }
    if (v instanceof Set) {
      var st = [];
      v.forEach(function (val) { st.push(fmt(val, depth + 1, seen)); });
      return 'Set(' + v.size + ') {' + (st.length ? ' ' + st.join(', ') + ' ' : '') + '}';
    }
    if (typeof Promise !== 'undefined' && v instanceof Promise) return 'Promise { <pending> }';
    if (Array.isArray(v)) {
      var items = v.slice(0, 50).map(function (x) { return fmt(x, depth + 1, seen); });
      var arr = '[ ' + items.join(', ') + (v.length > 50 ? ', … ' + (v.length - 50) + ' more' : '') + ' ]';
      if (v.length === 0) return '[]';
      if (arr.length > 80) arr = '[\n' + indent(items.join(',\n')) + '\n]';
      return arr;
    }
    var keys = Object.keys(v);
    var ctor = v.constructor && v.constructor.name && v.constructor.name !== 'Object' ? v.constructor.name + ' ' : '';
    if (keys.length === 0) return ctor + '{}';
    var parts = keys.map(function (k) {
      var key = /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
      return key + ': ' + fmt(v[k], depth + 1, seen);
    });
    var obj = ctor + '{ ' + parts.join(', ') + ' }';
    if (obj.length > 80) obj = ctor + '{\n' + indent(parts.join(',\n')) + '\n}';
    return obj;
  }
  function indent(s) {
    return s.split('\n').map(function (l) { return '  ' + l; }).join('\n');
  }

  function send(level, args) {
    var text = Array.prototype.slice.call(args).map(function (a) { return fmt(a); }).join(' ');
    post({ type: 'console', level: level, text: text });
  }

  ['log', 'info', 'warn', 'error', 'debug'].forEach(function (level) {
    var original = console[level];
    console[level] = function () {
      send(level === 'debug' ? 'log' : level, arguments);
      if (original) original.apply(console, arguments);
    };
  });
  console.table = function (data) {
    if (data && typeof data === 'object') {
      var rows = Array.isArray(data) ? data : Object.keys(data).map(function (k) { return Object.assign({ '(index)': k }, data[k]); });
      post({ type: 'console', level: 'table', rows: JSON.parse(JSON.stringify(rows)) });
    } else {
      send('log', arguments);
    }
  };
  var counts = {};
  console.count = function (label) {
    label = label || 'default';
    counts[label] = (counts[label] || 0) + 1;
    send('log', [label + ': ' + counts[label]]);
  };
  var timers = {};
  console.time = function (label) { timers[label || 'default'] = performance.now(); };
  console.timeEnd = function (label) {
    label = label || 'default';
    if (timers[label] !== undefined) send('log', [label + ': ' + (performance.now() - timers[label]).toFixed(2) + 'ms']);
  };
  console.clear = function () { post({ type: 'clear' }); };
  console.assert = function (cond) {
    if (!cond) send('error', ['Assertion failed:'].concat(Array.prototype.slice.call(arguments, 1)));
  };

  // Turns a stack trace into "(file:line)" using the //# sourceURL names the runtimes give each file.
  function locate(err) {
    var stack = String((err && err.stack) || '');
    var m = /([\w./-]+\.(?:js|jsx)):(\d+)(?::(\d+))?/.exec(stack);
    if (m && !/^(blob|https?):/.test(m[1])) {
      var line = Number(m[2]) - 2; // new Function() adds two header lines
      if (line > 0) return m[1] + ':' + line;
    }
    return null;
  }

  window.__labReportError = function (err, prefix) {
    var name = (err && err.name) || 'Error';
    var message = err && err.message !== undefined ? err.message : String(err);
    var where = (err && err.labFile && err.labLine) ? null : locate(err);
    post({
      type: 'console',
      level: 'error',
      text: (prefix ? prefix + '\n' : '') + 'Uncaught ' + name + ': ' + message + (where ? '  (' + where + ')' : ''),
    });
  };

  window.addEventListener('error', function (e) {
    if (e.defaultPrevented) return;
    if (e.error && window.__labReportError && locate(e.error)) {
      window.__labReportError(e.error);
      return;
    }
    var line = e.lineno ? e.lineno - LINE_OFFSET : 0;
    post({
      type: 'console',
      level: 'error',
      text: (e.message || 'Script error') + (line > 0 ? '  (line ' + line + ')' : ''),
    });
  });
  window.addEventListener('unhandledrejection', function (e) {
    if (e.defaultPrevented) return;
    var r = e.reason;
    if (window.__labReportError) window.__labReportError(r, 'Unhandled promise rejection:');
  });

  if (MODE === 'html') {
    // Keep the preview on this page: report links instead of following them.
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) === '#') {
        e.preventDefault();
        var target = href.length > 1 ? document.getElementById(decodeURIComponent(href.slice(1))) : document.body;
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else post({ type: 'console', level: 'warn', text: 'Link ' + href + ' points to no element with id="' + href.slice(1) + '"' });
        return;
      }
      e.preventDefault();
      var info = a.getAttribute('target') === '_blank'
        ? ' (target="_blank"' + (/noopener/.test(a.getAttribute('rel') || '') ? ', rel="' + a.getAttribute('rel') + '"' : ' — missing rel="noopener noreferrer"!') + ')'
        : '';
      post({ type: 'console', level: 'info', text: '🔗 Link clicked → ' + href + info });
    }, true);

    // Forms: let the page's own JS handle submit first; if nothing prevented it, show the data instead of navigating.
    document.addEventListener('submit', function (e) {
      var form = e.target;
      setTimeout(function () {}, 0);
      if (e.defaultPrevented) return;
      e.preventDefault();
      var data = {};
      try {
        new FormData(form).forEach(function (v, k) {
          var val = typeof v === 'string' ? v : '[file] ' + v.name;
          if (k in data) data[k] = [].concat(data[k], val);
          else data[k] = val;
        });
      } catch (err) { /* ignore */ }
      post({
        type: 'console',
        level: 'success',
        text: '✅ Form passed validation and was submitted (' + (form.getAttribute('method') || 'GET').toUpperCase() + ' ' + (form.getAttribute('action') || 'this page') + ')\n' + fmt(data),
      });
    });
  }
})();
