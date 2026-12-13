/* node-sim.js — a small, honest Node.js + Express simulator that runs inside the lab's sandboxed <iframe>.
 *
 * It is NOT real Node. It gives learners a place where their server code actually runs:
 *   - CommonJS modules: require('./routes/x'), module.exports, exports.fn
 *   - process.env (filled by require('dotenv').config() from the lab's .env file), process.exit()
 *   - express(), express.Router(), express.json(), route params, req.query, mounting, 404s,
 *     4-argument error middleware, next(err) — Express 4 rules (async errors are NOT caught for you)
 *   - cors, dotenv, bcrypt/bcryptjs, jsonwebtoken, mongoose (in-memory), fs (virtual files), path, os, events, http
 *
 * The parent page sends HTTP-like requests with postMessage and shows the responses.
 * Loaded as a raw string by Vite (?raw) and injected into the iframe document.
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

  // ---------------------------------------------------------------------------
  // Small helpers
  // ---------------------------------------------------------------------------
  function hashString(str) {
    // cyrb53 — fast, deterministic, good enough for a simulator (NOT real cryptography!)
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }
  function longHash(str, len) {
    var out = '';
    var i = 0;
    while (out.length < len) {
      out += hashString(i + ':' + str);
      i++;
    }
    return out.slice(0, len);
  }
  var B64CHARS = './ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  function randomChars(n) {
    var s = '';
    for (var i = 0; i < n; i++) s += B64CHARS[Math.floor(Math.random() * B64CHARS.length)];
    return s;
  }
  function b64url(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function fromB64url(str) {
    var s = str.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function deepClone(v) {
    return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  }
  function delay(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  // ---------------------------------------------------------------------------
  // process
  // ---------------------------------------------------------------------------
  function ProcessExit(code) {
    this.code = code;
    this.message = 'process.exit(' + code + ')';
  }
  var exited = false;
  var tickQueue = [];
  var processObj = {
    env: { NODE_ENV: 'development' },
    argv: ['node', ENTRY],
    platform: 'linux',
    version: 'v22.0.0 (lab simulator)',
    versions: { node: '22.0.0' },
    pid: 4242,
    cwd: function () { return '/app'; },
    uptime: function () { return performance.now() / 1000; },
    memoryUsage: function () { return { rss: 30000000, heapUsed: 12000000, heapTotal: 20000000 }; },
    hrtime: { bigint: function () { return BigInt(Math.round(performance.now() * 1e6)); } },
    exit: function (code) {
      code = code === undefined ? 0 : code;
      exited = true;
      post({ type: 'console', level: code === 0 ? 'info' : 'error', text: '[process exited with code ' + code + ']' });
      throw new ProcessExit(code);
    },
    nextTick: function (fn) {
      var args = Array.prototype.slice.call(arguments, 1);
      tickQueue.push(function () { fn.apply(null, args); });
      if (tickQueue.length === 1) {
        queueMicrotask(function () {
          while (tickQueue.length) tickQueue.shift()();
        });
      }
    },
    on: function () { return processObj; },
  };
  window.process = processObj;
  window.global = window;
  window.setImmediate = function (fn) {
    var args = Array.prototype.slice.call(arguments, 1);
    return setTimeout(function () { fn.apply(null, args); }, 0);
  };
  window.clearImmediate = function (id) { clearTimeout(id); };

  // ---------------------------------------------------------------------------
  // Virtual file system (lab files + anything written at runtime)
  // ---------------------------------------------------------------------------
  var vfs = {};
  Object.keys(FILES).forEach(function (name) { vfs[normalize(name)] = FILES[name]; });

  function normalize(p) {
    // The simulated project lives in /app, so '/app/data/x.json' and 'data/x.json' are the same file
    var parts = String(p).replace(/\\/g, '/').replace(/^\/app(\/|$)/, '').split('/');
    var out = [];
    parts.forEach(function (part) {
      if (!part || part === '.') return;
      if (part === '..') out.pop();
      else out.push(part);
    });
    return out.join('/');
  }
  function dirname(p) {
    var n = normalize(p);
    var i = n.lastIndexOf('/');
    return i === -1 ? '' : n.slice(0, i);
  }
  function enoent(p) {
    var e = new Error("ENOENT: no such file or directory, open '" + p + "'");
    e.code = 'ENOENT';
    e.errno = -2;
    return e;
  }

  var fs = {
    readFileSync: function (p, enc) {
      var key = normalize(p);
      if (!(key in vfs)) throw enoent(p);
      return vfs[key];
    },
    writeFileSync: function (p, data) { vfs[normalize(p)] = String(data); },
    appendFileSync: function (p, data) {
      var key = normalize(p);
      vfs[key] = (vfs[key] || '') + String(data);
    },
    existsSync: function (p) { return normalize(p) in vfs; },
    unlinkSync: function (p) {
      var key = normalize(p);
      if (!(key in vfs)) throw enoent(p);
      delete vfs[key];
    },
    readdirSync: function (p) {
      var base = normalize(p);
      var prefix = base ? base + '/' : '';
      var set = {};
      Object.keys(vfs).forEach(function (k) {
        if (k.indexOf(prefix) === 0) set[k.slice(prefix.length).split('/')[0]] = true;
      });
      return Object.keys(set);
    },
  };
  // Async (callback) versions finish on a later turn of the event loop — like real disk I/O.
  ['readFile', 'writeFile', 'appendFile', 'unlink', 'readdir'].forEach(function (name) {
    fs[name] = function () {
      var args = Array.prototype.slice.call(arguments);
      var cb = typeof args[args.length - 1] === 'function' ? args.pop() : function () {};
      setTimeout(function () {
        try {
          var result = fs[name + 'Sync'].apply(null, args);
          cb(null, result);
        } catch (err) {
          cb(err);
        }
      }, 8 + Math.floor(Math.random() * 10));
    };
  });
  fs.promises = {};
  ['readFile', 'writeFile', 'appendFile', 'unlink', 'readdir'].forEach(function (name) {
    fs.promises[name] = function () {
      var args = Array.prototype.slice.call(arguments);
      return new Promise(function (resolve, reject) {
        fs[name].apply(null, args.concat([function (err, data) { if (err) reject(err); else resolve(data); }]));
      });
    };
  });

  var path = {
    sep: '/',
    join: function () { return normalize(Array.prototype.slice.call(arguments).join('/')); },
    resolve: function () { return '/app/' + normalize(Array.prototype.slice.call(arguments).join('/')); },
    basename: function (p, ext) {
      var b = normalize(p).split('/').pop() || '';
      return ext && b.slice(-ext.length) === ext ? b.slice(0, -ext.length) : b;
    },
    dirname: function (p) { return dirname(p) || '.'; },
    extname: function (p) {
      var b = normalize(p).split('/').pop() || '';
      var i = b.lastIndexOf('.');
      return i > 0 ? b.slice(i) : '';
    },
  };

  var os = {
    platform: function () { return 'linux'; },
    type: function () { return 'Linux'; },
    arch: function () { return 'x64'; },
    hostname: function () { return 'wcc-lab'; },
    cpus: function () { return new Array(navigator.hardwareConcurrency || 4).fill({ model: 'Virtual CPU', speed: 2400 }); },
    totalmem: function () { return 8 * 1024 * 1024 * 1024; },
    freemem: function () { return 5 * 1024 * 1024 * 1024; },
    uptime: function () { return Math.round(performance.now() / 1000); },
    homedir: function () { return '/home/student'; },
    EOL: '\n',
  };

  // ---------------------------------------------------------------------------
  // events
  // ---------------------------------------------------------------------------
  function EventEmitter() { this._events = {}; }
  EventEmitter.prototype.on = function (name, fn) {
    (this._events[name] = this._events[name] || []).push(fn);
    return this;
  };
  EventEmitter.prototype.addListener = EventEmitter.prototype.on;
  EventEmitter.prototype.once = function (name, fn) {
    var self = this;
    function wrapper() { self.off(name, wrapper); fn.apply(self, arguments); }
    return this.on(name, wrapper);
  };
  EventEmitter.prototype.off = function (name, fn) {
    this._events[name] = (this._events[name] || []).filter(function (f) { return f !== fn; });
    return this;
  };
  EventEmitter.prototype.removeListener = EventEmitter.prototype.off;
  EventEmitter.prototype.emit = function (name) {
    var args = Array.prototype.slice.call(arguments, 1);
    var list = (this._events[name] || []).slice();
    var self = this;
    list.forEach(function (fn) { fn.apply(self, args); });
    return list.length > 0;
  };
  EventEmitter.prototype.listenerCount = function (name) { return (this._events[name] || []).length; };

  // ---------------------------------------------------------------------------
  // HTTP plumbing shared by http.createServer and express
  // ---------------------------------------------------------------------------
  var STATUS_TEXT = {
    200: 'OK', 201: 'Created', 204: 'No Content', 301: 'Moved Permanently', 302: 'Found', 304: 'Not Modified',
    400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed',
    409: 'Conflict', 422: 'Unprocessable Entity', 429: 'Too Many Requests', 500: 'Internal Server Error', 503: 'Service Unavailable',
  };

  var activeServer = null; // the handler that receives the parent's requests

  function parseQuery(qs) {
    var q = {};
    if (!qs) return q;
    qs.split('&').forEach(function (pair) {
      if (!pair) return;
      var i = pair.indexOf('=');
      var k = decodeURIComponent((i === -1 ? pair : pair.slice(0, i)).replace(/\+/g, ' '));
      var v = i === -1 ? '' : decodeURIComponent(pair.slice(i + 1).replace(/\+/g, ' '));
      if (k in q) q[k] = [].concat(q[k], v);
      else q[k] = v;
    });
    return q;
  }

  function makeRawReqRes(request, onFinish) {
    var url = request.path || '/';
    if (url.charAt(0) !== '/') url = '/' + url;
    var headers = {};
    Object.keys(request.headers || {}).forEach(function (k) {
      if (request.headers[k] !== '' && request.headers[k] != null) headers[k.toLowerCase()] = String(request.headers[k]);
    });
    if (request.body != null && request.body !== '' && !headers['content-type']) headers['content-type'] = 'application/json';
    headers.host = headers.host || 'localhost:' + (activeServer ? activeServer.port : 3000);

    var req = new EventEmitter();
    req.method = (request.method || 'GET').toUpperCase();
    req.url = url;
    req.headers = headers;
    req.rawBody = request.body == null ? '' : String(request.body);
    req.socket = { remoteAddress: '127.0.0.1' };
    req.ip = '127.0.0.1';

    var res = new EventEmitter();
    res.statusCode = 200;
    res.statusMessage = '';
    res._headers = {};
    res.headersSent = false;
    res.finished = false;
    res._chunks = [];
    res.setHeader = function (k, v) { res._headers[k.toLowerCase()] = v; return res; };
    res.getHeader = function (k) { return res._headers[k.toLowerCase()]; };
    res.removeHeader = function (k) { delete res._headers[k.toLowerCase()]; };
    res.writeHead = function (code, msgOrHeaders, maybeHeaders) {
      res.statusCode = code;
      var h = typeof msgOrHeaders === 'object' ? msgOrHeaders : maybeHeaders;
      if (h) Object.keys(h).forEach(function (k) { res.setHeader(k, h[k]); });
      res.headersSent = true;
      return res;
    };
    res.write = function (chunk) { res.headersSent = true; res._chunks.push(String(chunk)); return true; };
    res.end = function (chunk) {
      if (res.finished) {
        post({ type: 'console', level: 'error', text: 'Error [ERR_STREAM_WRITE_AFTER_END]: write after end' });
        return res;
      }
      if (chunk != null) res._chunks.push(String(chunk));
      res.finished = true;
      res.headersSent = true;
      res.emit('finish');
      onFinish({
        status: res.statusCode,
        statusText: res.statusMessage || STATUS_TEXT[res.statusCode] || '',
        headers: res._headers,
        body: res._chunks.join(''),
      });
      return res;
    };
    return { req: req, res: res };
  }

  function handleIncoming(request) {
    var started = performance.now();
    var id = request.id;
    if (exited) {
      post({ type: 'response', id: id, error: 'The server process has exited. Fix the code and press Run again.' });
      return;
    }
    if (!activeServer) {
      post({
        type: 'response',
        id: id,
        error: 'No server is listening. Call app.listen(PORT) (or server.listen) so your server can accept requests.',
      });
      return;
    }
    var pair = makeRawReqRes(request, function (out) {
      out.type = 'response';
      out.id = id;
      out.ms = Math.max(1, Math.round(performance.now() - started));
      post(out);
    });
    try {
      activeServer.handler(pair.req, pair.res);
      // Emit body stream events for raw http servers that listen to 'data'/'end'
      setTimeout(function () {
        if (pair.req.rawBody) pair.req.emit('data', pair.req.rawBody);
        pair.req.emit('end');
      }, 0);
    } catch (err) {
      if (err instanceof ProcessExit) return;
      reportError(err);
      post({ type: 'response', id: id, error: 'Your server crashed while handling this request: ' + err.message });
    }
  }

  function listenFactory(handler, label) {
    return function listen() {
      var args = Array.prototype.slice.call(arguments);
      var port = args[0];
      var cb = args.filter(function (a) { return typeof a === 'function'; })[0];
      if (typeof port === 'string' && /^\d+$/.test(port)) port = Number(port);
      if (typeof port !== 'number') port = 3000;
      activeServer = { handler: handler, port: port };
      post({ type: 'listening', port: port, label: label });
      if (cb) setTimeout(function () { runSafely(cb); }, 0);
      return { close: function (fn) { activeServer = null; if (fn) fn(); }, address: function () { return { port: port }; } };
    };
  }

  var http = {
    STATUS_CODES: STATUS_TEXT,
    createServer: function (handler) {
      var server = new EventEmitter();
      if (handler) server.on('request', handler);
      server.listen = listenFactory(function (req, res) { server.emit('request', req, res); }, 'http');
      return server;
    },
  };

  // ---------------------------------------------------------------------------
  // express
  // ---------------------------------------------------------------------------
  function compilePath(pattern, end) {
    if (pattern instanceof RegExp) return { regex: pattern, keys: [] };
    var keys = [];
    var p = String(pattern || '/');
    if (p === '*' || p === '/*' || /^\/?\{?\*[a-zA-Z_]*\}?$/.test(p)) {
      return { regex: /^(.*)\/?$/i, keys: [{ name: '0', splat: true }] };
    }
    var src = p
      .replace(/\/$/, '')
      .replace(/[.+?^${}()|[\]\\]/g, function (c) { return c === '{' || c === '}' ? '' : '\\' + c; })
      .replace(/\/\*([a-zA-Z_]*)/g, function (_, name) {
        keys.push({ name: name || '0', splat: true });
        return '/(.*)';
      })
      .replace(/:([a-zA-Z_$][\w$]*)(\\\?)?/g, function (_, name, optional) {
        keys.push({ name: name });
        return optional ? '?([^/]+)?' : '([^/]+?)';
      });
    if (!src) src = '';
    var regex = end ? new RegExp('^' + src + '\\/?$', 'i') : new RegExp('^' + src + '(?=\\/|$)', 'i');
    return { regex: regex, keys: keys };
  }

  function makeRouter() {
    function router(req, res, next) { router.handle(req, res, next); }
    router.stack = [];
    router.params = {};
    router.handle = function (req, res, out) { dispatchStack(router.stack, req, res, out); };

    router.use = function () {
      var args = Array.prototype.slice.call(arguments);
      var mount = '/';
      if (typeof args[0] === 'string' || args[0] instanceof RegExp) mount = args.shift();
      flatten(args).forEach(function (fn) {
        if (typeof fn !== 'function') {
          throw new TypeError('Router.use() requires a middleware function but got a ' + (fn === null ? 'null' : typeof fn) +
            (fn && typeof fn === 'object' ? ' (did you forget module.exports = router?)' : ''));
        }
        var c = compilePath(mount, false);
        router.stack.push({ use: true, mount: mount, regex: c.regex, keys: c.keys, fn: fn });
      });
      return router;
    };

    ['get', 'post', 'put', 'patch', 'delete', 'all', 'options', 'head'].forEach(function (m) {
      router[m] = function (routePath) {
        if (m === 'get' && arguments.length === 1 && typeof routePath === 'string' && router.settings) {
          return router.settings[routePath];
        }
        var handlers = flatten(Array.prototype.slice.call(arguments, 1));
        if (handlers.length === 0) throw new Error('Route.' + m + '() requires a callback function');
        handlers.forEach(function (fn) {
          if (typeof fn !== 'function') {
            throw new TypeError('Route.' + m + '() requires a callback function but got a [object ' +
              (fn === undefined ? 'Undefined' : typeof fn) + ']' + (fn === undefined ? ' — did you import (require) it correctly?' : ''));
          }
        });
        var c = compilePath(routePath, true);
        handlers.forEach(function (fn) {
          router.stack.push({ method: m === 'all' ? 'ALL' : m.toUpperCase(), path: routePath, regex: c.regex, keys: c.keys, fn: fn });
        });
        return router;
      };
    });

    router.route = function (routePath) {
      var api = {};
      ['get', 'post', 'put', 'patch', 'delete', 'all'].forEach(function (m) {
        api[m] = function () {
          router[m].apply(router, [routePath].concat(Array.prototype.slice.call(arguments)));
          return api;
        };
      });
      return api;
    };
    return router;
  }

  function flatten(arr) {
    return arr.reduce(function (acc, v) { return acc.concat(Array.isArray(v) ? flatten(v) : [v]); }, []);
  }

  function dispatchStack(stack, req, res, out) {
    var idx = 0;
    var basePath = req._remaining !== undefined ? req._remaining : req.path;
    var baseUrl = req.baseUrl || '';

    function next(err) {
      if (err === 'route' || err === 'router') err = undefined;
      // restore path state for this stack
      req._remaining = basePath;
      req.baseUrl = baseUrl;
      if (res.finished) return;
      var layer;
      var match = null;
      var found = false;
      while (idx < stack.length) {
        layer = stack[idx++];
        if (!layer.use && layer.method !== 'ALL' && layer.method !== req.method &&
            !(layer.method === 'GET' && req.method === 'HEAD')) continue;
        match = layer.regex.exec(basePath || '/');
        if (!match) continue;
        var isErrorHandler = layer.fn.length === 4;
        if (err && !isErrorHandler) continue;
        if (!err && isErrorHandler) continue;
        found = true;
        break;
      }
      if (!found) return out(err);

      var params = {};
      layer.keys.forEach(function (k, i) {
        var v = match[i + 1];
        if (v !== undefined) {
          try { params[k.name] = decodeURIComponent(v); } catch (e) { params[k.name] = v; }
        }
      });
      if (layer.use) {
        var matched = match[0];
        req._remaining = basePath.slice(matched.length) || '/';
        if (req._remaining.charAt(0) !== '/') req._remaining = '/' + req._remaining;
        req.baseUrl = baseUrl + (matched === '/' ? '' : matched);
        req.params = Object.assign({}, req.params, params);
      } else {
        req.params = params;
        req.route = { path: layer.path, method: layer.method.toLowerCase() };
      }

      try {
        var result = err ? layer.fn(err, req, res, next) : layer.fn(req, res, next);
        if (result && typeof result.then === 'function') {
          result.then(null, function (asyncErr) {
            // Express 4 does NOT forward rejected promises to next(err) — the request just hangs.
            if (asyncErr instanceof ProcessExit) return;
            reportError(asyncErr, 'UnhandledPromiseRejection (an async route threw, but Express 4 does not catch it — use try/catch and next(err))');
          });
        }
      } catch (thrown) {
        if (thrown instanceof ProcessExit) throw thrown;
        next(thrown);
      }
    }
    next();
  }

  function enhance(req, res, app) {
    var qIndex = req.url.indexOf('?');
    req.path = qIndex === -1 ? req.url : req.url.slice(0, qIndex);
    req.originalUrl = req.url;
    req.query = parseQuery(qIndex === -1 ? '' : req.url.slice(qIndex + 1));
    req.params = {};
    req.baseUrl = '';
    req.body = undefined;
    req.app = app;
    req.protocol = 'http';
    req.hostname = 'localhost';
    req.get = req.header = function (name) { return req.headers[String(name).toLowerCase()]; };
    req.is = function (type) { return (req.headers['content-type'] || '').indexOf(type) !== -1; };

    res.locals = {};
    res.req = req;
    res.app = app;
    res.status = function (code) {
      if (typeof code !== 'number' || code < 100 || code > 999) {
        throw new RangeError('Invalid status code: ' + code);
      }
      res.statusCode = code;
      return res;
    };
    res.set = res.header = function (k, v) {
      if (typeof k === 'object') Object.keys(k).forEach(function (key) { res.setHeader(key, k[key]); });
      else res.setHeader(k, v);
      return res;
    };
    res.get = function (k) { return res.getHeader(k); };
    res.type = function (t) {
      res.setHeader('Content-Type', t.indexOf('/') === -1 ? (t === 'json' ? 'application/json' : 'text/' + t) : t);
      return res;
    };
    res.json = function (obj) {
      if (res.finished) {
        var e = new Error('Cannot set headers after they are sent to the client');
        e.code = 'ERR_HTTP_HEADERS_SENT';
        throw e;
      }
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      return res.end(JSON.stringify(obj === undefined ? null : obj));
    };
    res.send = function (body) {
      if (res.finished) {
        var e = new Error('Cannot set headers after they are sent to the client');
        e.code = 'ERR_HTTP_HEADERS_SENT';
        throw e;
      }
      if (body !== null && typeof body === 'object') return res.json(body);
      if (typeof body === 'number') {
        res.statusCode = body;
        body = STATUS_TEXT[body] || String(body);
      }
      if (!res.getHeader('content-type')) res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end(body === undefined ? '' : String(body));
    };
    res.sendStatus = function (code) {
      res.statusCode = code;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end(STATUS_TEXT[code] || String(code));
    };
    res.redirect = function (a, b) {
      var code = typeof a === 'number' ? a : 302;
      var to = typeof a === 'number' ? b : a;
      res.statusCode = code;
      res.setHeader('Location', to);
      return res.end('Redirecting to ' + to);
    };
    res.cookie = function (name, value) {
      res.setHeader('Set-Cookie', name + '=' + value);
      return res;
    };
  }

  function createApp() {
    var app = makeRouter();
    app.settings = {};
    app.locals = {};
    app.set = function (k, v) { app.settings[k] = v; return app; };
    app.enable = function (k) { app.settings[k] = true; return app; };
    app.disable = function (k) { app.settings[k] = false; return app; };

    function handleRequest(req, res) {
      enhance(req, res, app);
      req._remaining = req.path;
      app.handle(req, res, function finalHandler(err) {
        if (res.finished) return;
        if (err) {
          var status = err.status || err.statusCode || 500;
          reportError(err);
          res.statusCode = status < 400 ? 500 : status;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end('<pre>' + (err.stack || err.message || String(err)) + '</pre>');
        } else {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end('<pre>Cannot ' + req.method + ' ' + req.path + '</pre>');
        }
      });
    }
    app.listen = listenFactory(handleRequest, 'express');
    app.handleRequest = handleRequest;
    return app;
  }

  function express() { return createApp(); }
  express.Router = function () { return makeRouter(); };
  express.json = function () {
    return function jsonParser(req, res, next) {
      if (req.body !== undefined) return next();
      req.body = {};
      var ct = req.headers['content-type'] || '';
      if (req.rawBody && ct.indexOf('json') !== -1) {
        try {
          req.body = JSON.parse(req.rawBody);
        } catch (e) {
          var err = new SyntaxError('Unexpected token in JSON at position 0 — the request body is not valid JSON');
          err.status = 400;
          err.type = 'entity.parse.failed';
          return next(err);
        }
      }
      next();
    };
  };
  express.urlencoded = function () {
    return function urlencodedParser(req, res, next) {
      if (req.body === undefined) req.body = {};
      if ((req.headers['content-type'] || '').indexOf('urlencoded') !== -1) req.body = parseQuery(req.rawBody);
      next();
    };
  };
  express.static = function (root) {
    return function serveStatic(req, res, next) {
      var key = normalize(root + '/' + req._remaining);
      if (key in vfs) {
        res.setHeader('Content-Type', /\.css$/.test(key) ? 'text/css' : /\.js$/.test(key) ? 'application/javascript' : 'text/html');
        return res.end(vfs[key]);
      }
      next();
    };
  };

  function cors(options) {
    options = options || {};
    return function corsMiddleware(req, res, next) {
      var origin = options.origin === undefined ? '*' : options.origin;
      var reqOrigin = req.headers.origin;
      var allow;
      if (origin === true) allow = reqOrigin || '*';
      else if (Array.isArray(origin)) allow = origin.indexOf(reqOrigin) !== -1 ? reqOrigin : undefined;
      else allow = origin;
      if (allow) res.setHeader('Access-Control-Allow-Origin', allow);
      if (options.credentials) res.setHeader('Access-Control-Allow-Credentials', 'true');
      if (req.method === 'OPTIONS') {
        res.setHeader('Access-Control-Allow-Methods', (options.methods || ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE']).join(','));
        res.setHeader('Access-Control-Allow-Headers', (options.allowedHeaders || ['Content-Type', 'Authorization']).join(','));
        res.statusCode = 204;
        return res.end();
      }
      next();
    };
  }

  // ---------------------------------------------------------------------------
  // dotenv
  // ---------------------------------------------------------------------------
  var dotenv = {
    config: function (opts) {
      var file = normalize((opts && opts.path) || '.env');
      if (!(file in vfs)) {
        return { error: enoent(file) };
      }
      var parsed = dotenv.parse(vfs[file]);
      Object.keys(parsed).forEach(function (k) {
        if (!(k in processObj.env)) processObj.env[k] = parsed[k];
      });
      return { parsed: parsed };
    },
    parse: function (text) {
      var out = {};
      String(text).split(/\r?\n/).forEach(function (line) {
        var t = line.trim();
        if (!t || t.charAt(0) === '#') return;
        var i = t.indexOf('=');
        if (i === -1) return;
        var k = t.slice(0, i).trim();
        var v = t.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
        out[k] = v;
      });
      return out;
    },
  };

  // ---------------------------------------------------------------------------
  // bcrypt (simulated — same API and hash shape, NOT real cryptography)
  // ---------------------------------------------------------------------------
  function bcryptHashSync(pw, saltOrRounds) {
    if (typeof pw !== 'string') throw new Error('data and salt arguments required (password must be a string)');
    var salt = typeof saltOrRounds === 'string' ? saltOrRounds : bcryptGenSaltSync(saltOrRounds || 10);
    var cost = salt.slice(4, 6);
    var saltPart = salt.slice(7, 29);
    return '$2b$' + cost + '$' + saltPart + longHash(saltPart + pw + cost, 31);
  }
  function bcryptGenSaltSync(rounds) {
    var r = String(rounds || 10).padStart(2, '0');
    return '$2b$' + r + '$' + randomChars(22);
  }
  function bcryptCompareSync(pw, hash) {
    if (typeof hash !== 'string' || hash.indexOf('$2') !== 0) return false;
    var cost = hash.slice(4, 6);
    var saltPart = hash.slice(7, 29);
    return hash === '$2b$' + cost + '$' + saltPart + longHash(saltPart + String(pw) + cost, 31);
  }
  function asyncify(fn, ms) {
    return function () {
      var args = Array.prototype.slice.call(arguments);
      var cb = typeof args[args.length - 1] === 'function' ? args.pop() : null;
      var p = delay(ms).then(function () { return fn.apply(null, args); });
      if (cb) { p.then(function (v) { cb(null, v); }, cb); return undefined; }
      return p;
    };
  }
  var bcrypt = {
    hashSync: bcryptHashSync,
    genSaltSync: bcryptGenSaltSync,
    compareSync: bcryptCompareSync,
    hash: asyncify(bcryptHashSync, 40),
    genSalt: asyncify(bcryptGenSaltSync, 5),
    compare: asyncify(bcryptCompareSync, 40),
    getRounds: function (h) { return Number(String(h).slice(4, 6)); },
  };

  // ---------------------------------------------------------------------------
  // jsonwebtoken (simulated HS256 — real token format, simulated signature)
  // ---------------------------------------------------------------------------
  function parseDuration(v) {
    if (typeof v === 'number') return v;
    var m = /^(\d+)\s*(ms|s|m|h|d|w|y)?$/.exec(String(v).trim());
    if (!m) throw new Error('"expiresIn" should be a number of seconds or string representing a timespan');
    var n = Number(m[1]);
    var mult = { ms: 0.001, s: 1, m: 60, h: 3600, d: 86400, w: 604800, y: 31557600 }[m[2] || 's'];
    return Math.floor(n * mult);
  }
  function JsonWebTokenError(message) { this.name = 'JsonWebTokenError'; this.message = message; this.stack = this.name + ': ' + message; }
  JsonWebTokenError.prototype = Object.create(Error.prototype);
  function TokenExpiredError(message, expiredAt) {
    this.name = 'TokenExpiredError'; this.message = message; this.expiredAt = expiredAt; this.stack = this.name + ': ' + message;
  }
  TokenExpiredError.prototype = Object.create(Error.prototype);

  var jwt = {
    JsonWebTokenError: JsonWebTokenError,
    TokenExpiredError: TokenExpiredError,
    sign: function (payload, secret, options, cb) {
      if (typeof options === 'function') { cb = options; options = {}; }
      options = options || {};
      if (!secret) {
        var e = new Error('secretOrPrivateKey must have a value (is process.env.JWT_SECRET loaded? did you call dotenv.config()?)');
        if (cb) { cb(e); return; }
        throw e;
      }
      var now = Math.floor(Date.now() / 1000);
      var body = Object.assign({}, typeof payload === 'object' ? payload : { data: payload }, { iat: now });
      if (options.expiresIn !== undefined) body.exp = now + parseDuration(options.expiresIn);
      if (options.subject) body.sub = options.subject;
      var head = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
      var data = head + '.' + b64url(JSON.stringify(body));
      var token = data + '.' + b64url(longHash(String(secret) + '|' + data, 32));
      if (cb) { setTimeout(function () { cb(null, token); }, 0); return; }
      return token;
    },
    verify: function (token, secret, options, cb) {
      if (typeof options === 'function') { cb = options; options = {}; }
      try {
        if (!token || typeof token !== 'string') throw new JsonWebTokenError('jwt must be provided');
        var parts = token.split('.');
        if (parts.length !== 3) throw new JsonWebTokenError('jwt malformed');
        if (!secret) throw new JsonWebTokenError('secret or public key must be provided');
        var expected = b64url(longHash(String(secret) + '|' + parts[0] + '.' + parts[1], 32));
        if (expected !== parts[2]) throw new JsonWebTokenError('invalid signature');
        var payload;
        try { payload = JSON.parse(fromB64url(parts[1])); } catch (e) { throw new JsonWebTokenError('jwt malformed'); }
        if (payload.exp && Math.floor(Date.now() / 1000) >= payload.exp) {
          throw new TokenExpiredError('jwt expired', new Date(payload.exp * 1000));
        }
        if (cb) { cb(null, payload); return; }
        return payload;
      } catch (err) {
        if (cb) { cb(err); return; }
        throw err;
      }
    },
    decode: function (token) {
      try { return JSON.parse(fromB64url(String(token).split('.')[1])); } catch (e) { return null; }
    },
  };

  // ---------------------------------------------------------------------------
  // mongoose (in-memory)
  // ---------------------------------------------------------------------------
  var objectIdCounter = Math.floor(Math.random() * 0xffffff);
  function newObjectIdString() {
    var ts = Math.floor(Date.now() / 1000).toString(16).padStart(8, '0');
    objectIdCounter = (objectIdCounter + 1) % 0xffffff;
    return ts + 'a1b2c3d4e5' + objectIdCounter.toString(16).padStart(6, '0');
  }
  function isValidObjectId(v) { return /^[0-9a-f]{24}$/i.test(String(v)); }

  function ValidationError(errors, modelName) {
    this.name = 'ValidationError';
    this.errors = errors;
    this._message = modelName + ' validation failed';
    this.message = modelName + ' validation failed: ' + Object.keys(errors).map(function (k) { return k + ': ' + errors[k].message; }).join(', ');
    this.stack = this.name + ': ' + this.message;
  }
  ValidationError.prototype = Object.create(Error.prototype);
  function CastError(path, value) {
    this.name = 'CastError';
    this.path = path;
    this.value = value;
    this.kind = 'ObjectId';
    this.message = 'Cast to ObjectId failed for value "' + value + '" (type ' + typeof value + ') at path "' + path + '"';
    this.stack = this.name + ': ' + this.message;
  }
  CastError.prototype = Object.create(Error.prototype);

  var Types = { ObjectId: function ObjectIdType() {}, String: String, Number: Number, Boolean: Boolean, Date: Date, Mixed: Object };

  function Schema(definition, options) {
    this.definition = definition || {};
    this.options = options || {};
    this.paths = {};
    this.hooks = { pre: {}, post: {} };
    this.methods = {};
    this.statics = {};
    this.virtuals = {};
    var self = this;
    Object.keys(this.definition).forEach(function (key) {
      var def = self.definition[key];
      if (typeof def === 'function' || Array.isArray(def)) def = { type: def };
      else if (def && typeof def === 'object' && !def.type && !Array.isArray(def)) def = { type: Object, nested: def };
      self.paths[key] = def;
    });
  }
  Schema.Types = Types;
  Schema.prototype.pre = function (name, fn) {
    (this.hooks.pre[name] = this.hooks.pre[name] || []).push(fn);
    return this;
  };
  Schema.prototype.post = function (name, fn) {
    (this.hooks.post[name] = this.hooks.post[name] || []).push(fn);
    return this;
  };
  Schema.prototype.virtual = function (name) {
    var self = this;
    return { get: function (fn) { self.virtuals[name] = fn; return this; } };
  };
  Schema.prototype.index = function () { return this; };

  function ruleOf(v) {
    if (Array.isArray(v)) return { value: v[0], message: v[1] };
    return { value: v, message: null };
  }

  function castAndValidate(schema, data, modelName, isUpdate) {
    var errors = {};
    var out = {};
    Object.keys(schema.paths).forEach(function (key) {
      var def = schema.paths[key];
      var has = data[key] !== undefined && data[key] !== null;
      var v = data[key];
      if (!has && def.default !== undefined && !isUpdate) {
        v = typeof def.default === 'function' ? def.default() : deepClone(def.default);
        has = v !== undefined && v !== null;
      }
      if (!has) {
        var req = ruleOf(def.required);
        var required = typeof req.value === 'function' ? req.value.call(data) : req.value;
        if (required && !isUpdate) {
          errors[key] = { path: key, kind: 'required', message: req.message || 'Path `' + key + '` is required.' };
        }
        if (data[key] === null) out[key] = null;
        return;
      }
      var type = def.type;
      if (type === String) {
        v = String(v);
        if (def.trim) v = v.trim();
        if (def.lowercase) v = v.toLowerCase();
        if (def.uppercase) v = v.toUpperCase();
        var reqS = ruleOf(def.required);
        if (reqS.value === true && v === '' && !isUpdate) {
          errors[key] = { path: key, kind: 'required', message: reqS.message || 'Path `' + key + '` is required.' };
        }
        var minl = ruleOf(def.minlength || def.minLength);
        if (minl.value != null && v.length < minl.value) {
          errors[key] = { path: key, kind: 'minlength', message: minl.message || 'Path `' + key + '` (`' + v + '`) is shorter than the minimum allowed length (' + minl.value + ').' };
        }
        var maxl = ruleOf(def.maxlength || def.maxLength);
        if (maxl.value != null && v.length > maxl.value) {
          errors[key] = { path: key, kind: 'maxlength', message: maxl.message || 'Path `' + key + '` (`' + v + '`) is longer than the maximum allowed length (' + maxl.value + ').' };
        }
        var en = def.enum && (Array.isArray(def.enum) ? { values: def.enum } : def.enum);
        if (en && en.values.indexOf(v) === -1) {
          errors[key] = { path: key, kind: 'enum', message: en.message || '`' + v + '` is not a valid enum value for path `' + key + '`.' };
        }
        var match = ruleOf(def.match);
        if (match.value && !match.value.test(v)) {
          errors[key] = { path: key, kind: 'regexp', message: match.message || 'Path `' + key + '` is invalid (' + v + ').' };
        }
      } else if (type === Number) {
        var n = Number(v);
        if (isNaN(n)) {
          errors[key] = { path: key, kind: 'Number', message: 'Cast to Number failed for value "' + v + '" at path "' + key + '"' };
        } else {
          v = n;
          var mn = ruleOf(def.min);
          if (mn.value != null && n < mn.value) errors[key] = { path: key, kind: 'min', message: mn.message || 'Path `' + key + '` (' + n + ') is less than minimum allowed value (' + mn.value + ').' };
          var mx = ruleOf(def.max);
          if (mx.value != null && n > mx.value) errors[key] = { path: key, kind: 'max', message: mx.message || 'Path `' + key + '` (' + n + ') is more than maximum allowed value (' + mx.value + ').' };
        }
      } else if (type === Boolean) {
        v = v === true || v === 'true' || v === 1;
      } else if (type === Date) {
        v = new Date(v).toISOString();
      } else if (type === Types.ObjectId || type === 'ObjectId') {
        v = String(v && v._id ? v._id : v);
        if (!isValidObjectId(v)) errors[key] = new CastError(key, v);
      } else {
        v = deepClone(v);
      }
      out[key] = v;
    });
    if (Object.keys(errors).length) throw new ValidationError(errors, modelName);
    return out;
  }

  var models = {};
  var connection = { readyState: 0, host: null, name: null, on: function () { return connection; }, once: function () { return connection; } };

  function Query(exec) {
    this._exec = exec;
    this._sort = null;
    this._limit = null;
    this._skip = 0;
    this._select = null;
    this._populate = [];
    this._lean = false;
  }
  Query.prototype.sort = function (s) { this._sort = s; return this; };
  Query.prototype.limit = function (n) { this._limit = n; return this; };
  Query.prototype.skip = function (n) { this._skip = n; return this; };
  Query.prototype.select = function (s) { this._select = s; return this; };
  Query.prototype.populate = function (p, sel) { this._populate.push({ path: typeof p === 'string' ? p : p.path, select: sel || (p && p.select) }); return this; };
  Query.prototype.lean = function () { this._lean = true; return this; };
  Query.prototype.exec = function () { var self = this; return delay(12).then(function () { return self._exec(self); }); };
  Query.prototype.then = function (a, b) { return this.exec().then(a, b); };
  Query.prototype.catch = function (b) { return this.exec().catch(b); };
  Query.prototype.countDocuments = function () { var self = this; return delay(5).then(function () { var r = self._exec(self); return Array.isArray(r) ? r.length : r ? 1 : 0; }); };

  function matchesFilter(doc, filter) {
    return Object.keys(filter || {}).every(function (k) {
      var cond = filter[k];
      var v = k === '_id' ? doc._id : doc[k];
      if (cond && typeof cond === 'object' && !Array.isArray(cond) && !(cond instanceof RegExp)) {
        return Object.keys(cond).every(function (op) {
          var c = cond[op];
          switch (op) {
            case '$gt': return v > c;
            case '$gte': return v >= c;
            case '$lt': return v < c;
            case '$lte': return v <= c;
            case '$ne': return String(v) !== String(c);
            case '$in': return c.map(String).indexOf(String(v)) !== -1;
            case '$nin': return c.map(String).indexOf(String(v)) === -1;
            case '$regex': return new RegExp(c, cond.$options || '').test(v);
            case '$options': return true;
            case '$exists': return (v !== undefined) === c;
            default: return false;
          }
        });
      }
      if (cond instanceof RegExp) return cond.test(v);
      return String(v) === String(cond && cond._id ? cond._id : cond);
    });
  }

  function model(name, schema) {
    if (!schema) {
      if (models[name]) return models[name];
      throw new Error('Schema hasn\'t been registered for model "' + name + '".');
    }
    if (models[name]) {
      var e = new Error('Cannot overwrite `' + name + '` model once compiled.');
      e.name = 'OverwriteModelError';
      throw e;
    }
    var store = [];
    var collectionName = name.toLowerCase() + (/s$/.test(name.toLowerCase()) ? '' : 's');
    var hidden = Object.keys(schema.paths).filter(function (k) { return schema.paths[k].select === false; });

    function Model(data) {
      var self = this;
      Object.defineProperty(this, '_modified', { value: {}, writable: true, enumerable: false });
      Object.defineProperty(this, '_isNew', { value: true, writable: true, enumerable: false });
      Object.defineProperty(this, '_hidden', { value: {}, writable: true, enumerable: false });
      data = data || {};
      this._id = data._id ? String(data._id) : newObjectIdString();
      Object.keys(schema.paths).forEach(function (k) {
        var def = schema.paths[k];
        if (data[k] !== undefined) self[k] = data[k];
        else if (def.default !== undefined) self[k] = typeof def.default === 'function' ? def.default() : deepClone(def.default);
        self._modified[k] = data[k] !== undefined;
      });
      if (data.createdAt) this.createdAt = data.createdAt;
      if (data.updatedAt) this.updatedAt = data.updatedAt;
    }
    Object.defineProperty(Model.prototype, 'id', { get: function () { return String(this._id); } });
    Model.modelName = name;
    Model.collection = { name: collectionName };
    Model.schema = schema;

    Model.prototype.isModified = function (p) {
      if (this._isNew) return p ? this[p] !== undefined : true;
      return p ? !!this._modified[p] : Object.keys(this._modified).some(function (k) { return this._modified[k]; }, this);
    };
    Model.prototype.markModified = function (p) { this._modified[p] = true; };
    Model.prototype.set = function (k, v) {
      if (typeof k === 'object') { Object.keys(k).forEach(function (key) { this.set(key, k[key]); }, this); return this; }
      this[k] = v;
      this._modified[k] = true;
      return this;
    };
    Model.prototype.get = function (k) { return this[k]; };
    Model.prototype.toObject = Model.prototype.toJSON = function () {
      var o = { _id: this._id };
      var self = this;
      Object.keys(schema.paths).forEach(function (k) { if (self[k] !== undefined) o[k] = deepClone(self[k]); });
      if (schema.options.timestamps) { o.createdAt = this.createdAt; o.updatedAt = this.updatedAt; }
      o.__v = 0;
      Object.keys(schema.virtuals).forEach(function (v) { if (schema.options.toJSON && schema.options.toJSON.virtuals) o[v] = schema.virtuals[v].call(self); });
      return o;
    };
    Object.keys(schema.virtuals).forEach(function (v) {
      Object.defineProperty(Model.prototype, v, { get: function () { return schema.virtuals[v].call(this); } });
    });
    Object.keys(schema.methods).forEach(function (m) { Model.prototype[m] = schema.methods[m]; });
    Object.keys(schema.statics).forEach(function (m) { Model[m] = schema.statics[m]; });

    function runHooks(kind, hookName, ctx) {
      var list = (schema.hooks[kind][hookName] || []).slice();
      return list.reduce(function (p, fn) {
        return p.then(function () {
          return new Promise(function (resolve, reject) {
            var called = false;
            function next(err) { if (called) return; called = true; if (err) reject(err); else resolve(); }
            try {
              var r = fn.length >= 1 && kind === 'pre' ? fn.call(ctx, next) : fn.call(ctx, ctx, next);
              if (r && typeof r.then === 'function') r.then(function () { next(); }, next);
              else if (fn.length === 0) next();
            } catch (err) { next(err); }
          });
        });
      }, Promise.resolve());
    }

    Model.prototype.validate = function () {
      var data = {};
      var self = this;
      Object.keys(schema.paths).forEach(function (k) { data[k] = self[k]; });
      return castAndValidate(schema, data, name, false);
    };

    Model.prototype.save = function () {
      var self = this;
      return delay(15).then(function () {
        return runHooks('pre', 'validate', self);
      }).then(function () {
        var clean = self.validate();
        Object.keys(clean).forEach(function (k) { self[k] = clean[k]; });
        return runHooks('pre', 'save', self);
      }).then(function () {
        var clean = self.validate();
        Object.keys(clean).forEach(function (k) { self[k] = clean[k]; });
        // unique indexes
        Object.keys(schema.paths).forEach(function (k) {
          if (!schema.paths[k].unique || self[k] === undefined) return;
          var dup = store.find(function (d) { return d._id !== self._id && String(d[k]) === String(self[k]); });
          if (dup) {
            var e = new Error('E11000 duplicate key error collection: test.' + collectionName + ' index: ' + k + '_1 dup key: { ' + k + ': "' + self[k] + '" }');
            e.name = 'MongoServerError';
            e.code = 11000;
            e.keyValue = {};
            e.keyValue[k] = self[k];
            throw e;
          }
        });
        var now = new Date().toISOString();
        if (schema.options.timestamps) {
          if (self._isNew) self.createdAt = now;
          self.updatedAt = now;
        }
        var raw = self.toObject();
        hidden.forEach(function (h) { raw[h] = self[h]; });
        var i = store.findIndex(function (d) { return d._id === self._id; });
        if (i === -1) store.push(raw); else store[i] = raw;
        self._isNew = false;
        self._modified = {};
        return runHooks('post', 'save', self);
      }).then(function () { return self; });
    };

    Model.prototype.deleteOne = function () {
      var self = this;
      return delay(10).then(function () {
        store = store.filter(function (d) { return d._id !== self._id; });
        return { acknowledged: true, deletedCount: 1 };
      });
    };
    Model.prototype.populate = function () { return Promise.resolve(this); };

    function hydrate(raw, q) {
      if (!raw) return null;
      var doc = new Model(raw);
      doc._isNew = false;
      doc._modified = {};
      var include = q && q._select ? String(q._select) : '';
      hidden.forEach(function (h) {
        if (include.indexOf('+' + h) === -1) delete doc[h];
      });
      if (include && !/^\+/.test(include.trim())) {
        var fields = include.split(/\s+/).filter(Boolean);
        var exclude = fields.every(function (f) { return f.charAt(0) === '-'; });
        Object.keys(schema.paths).forEach(function (k) {
          if (exclude ? fields.indexOf('-' + k) !== -1 : fields.indexOf(k) === -1 && fields.indexOf('+' + k) === -1) delete doc[k];
        });
      }
      if (q && q._populate.length) {
        q._populate.forEach(function (p) {
          var def = schema.paths[p.path];
          if (def && def.ref && models[def.ref] && doc[p.path]) {
            var refDoc = models[def.ref]._raw().find(function (d) { return d._id === String(doc[p.path]); });
            if (refDoc) {
              var o = models[def.ref]._hydrate(refDoc, { _select: p.select, _populate: [] }).toObject();
              doc[p.path] = o;
            }
          }
        });
      }
      return q && q._lean ? doc.toObject() : doc;
    }
    Model._raw = function () { return store; };
    Model._hydrate = hydrate;

    function findMany(filter, q) {
      var list = store.filter(function (d) { return matchesFilter(d, filter); });
      if (q._sort) {
        var sortSpec = typeof q._sort === 'string'
          ? q._sort.split(/\s+/).filter(Boolean).reduce(function (acc, f) { acc[f.replace(/^-/, '')] = f.charAt(0) === '-' ? -1 : 1; return acc; }, {})
          : q._sort;
        var keys = Object.keys(sortSpec);
        list = list.slice().sort(function (a, b) {
          for (var i = 0; i < keys.length; i++) {
            var k = keys[i];
            var dir = sortSpec[k] === -1 || sortSpec[k] === 'desc' || sortSpec[k] === 'descending' ? -1 : 1;
            if (a[k] < b[k]) return -1 * dir;
            if (a[k] > b[k]) return 1 * dir;
          }
          return 0;
        });
      }
      list = list.slice(q._skip || 0);
      if (q._limit) list = list.slice(0, q._limit);
      return list.map(function (raw) { return hydrate(raw, q); });
    }
    function checkId(id) {
      var s = String(id && id._id ? id._id : id);
      if (!isValidObjectId(s)) throw new CastError('_id', s);
      return s;
    }

    Model.find = function (filter) {
      return new Query(function (q) { return findMany(filter || {}, q); });
    };
    Model.findOne = function (filter) {
      return new Query(function (q) { return findMany(filter || {}, Object.assign(Object.create(Query.prototype), q, { _limit: 1 }))[0] || null; });
    };
    Model.findById = function (id) {
      return new Query(function (q) {
        var s = checkId(id);
        var raw = store.find(function (d) { return d._id === s; });
        return hydrate(raw, q);
      });
    };
    Model.exists = function (filter) {
      return delay(5).then(function () {
        var d = store.find(function (x) { return matchesFilter(x, filter); });
        return d ? { _id: d._id } : null;
      });
    };
    Model.countDocuments = function (filter) {
      return delay(5).then(function () { return store.filter(function (d) { return matchesFilter(d, filter || {}); }).length; });
    };
    Model.create = function (data) {
      if (Array.isArray(data)) return Promise.all(data.map(function (d) { return Model.create(d); }));
      return new Model(data).save();
    };
    Model.insertMany = function (arr) { return Model.create(arr); };

    function applyUpdate(raw, update, opts) {
      var set = update.$set ? update.$set : update;
      var merged = Object.assign({}, raw);
      Object.keys(set).forEach(function (k) { if (k.charAt(0) !== '$' && k !== '_id') merged[k] = set[k]; });
      if (update.$inc) Object.keys(update.$inc).forEach(function (k) { merged[k] = (merged[k] || 0) + update.$inc[k]; });
      if (update.$push) Object.keys(update.$push).forEach(function (k) { merged[k] = (merged[k] || []).concat([update.$push[k]]); });
      if (opts && opts.runValidators) {
        var partial = {};
        Object.keys(set).forEach(function (k) { if (schema.paths[k]) partial[k] = set[k]; });
        var clean = castAndValidate(schema, partial, name, true);
        Object.keys(clean).forEach(function (k) { merged[k] = clean[k]; });
      }
      if (schema.options.timestamps) merged.updatedAt = new Date().toISOString();
      return merged;
    }
    Model.findByIdAndUpdate = function (id, update, opts) {
      opts = opts || {};
      return new Query(function (q) {
        var s = checkId(id);
        var i = store.findIndex(function (d) { return d._id === s; });
        if (i === -1) return null;
        var before = store[i];
        store[i] = applyUpdate(before, update || {}, opts);
        return hydrate(opts.new || opts.returnDocument === 'after' ? store[i] : before, q);
      });
    };
    Model.findOneAndUpdate = function (filter, update, opts) {
      opts = opts || {};
      return new Query(function (q) {
        var i = store.findIndex(function (d) { return matchesFilter(d, filter); });
        if (i === -1) return null;
        var before = store[i];
        store[i] = applyUpdate(before, update || {}, opts);
        return hydrate(opts.new || opts.returnDocument === 'after' ? store[i] : before, q);
      });
    };
    Model.updateOne = function (filter, update, opts) {
      return delay(10).then(function () {
        var i = store.findIndex(function (d) { return matchesFilter(d, filter); });
        if (i === -1) return { acknowledged: true, matchedCount: 0, modifiedCount: 0 };
        store[i] = applyUpdate(store[i], update || {}, opts);
        return { acknowledged: true, matchedCount: 1, modifiedCount: 1 };
      });
    };
    Model.findByIdAndDelete = Model.findByIdAndRemove = function (id) {
      return new Query(function (q) {
        var s = checkId(id);
        var raw = store.find(function (d) { return d._id === s; });
        store = store.filter(function (d) { return d._id !== s; });
        return hydrate(raw, q);
      });
    };
    Model.findOneAndDelete = function (filter) {
      return new Query(function (q) {
        var raw = store.find(function (d) { return matchesFilter(d, filter); });
        if (raw) store = store.filter(function (d) { return d !== raw; });
        return hydrate(raw, q);
      });
    };
    Model.deleteOne = function (filter) {
      return delay(10).then(function () {
        var raw = store.find(function (d) { return matchesFilter(d, filter); });
        if (raw) store = store.filter(function (d) { return d !== raw; });
        return { acknowledged: true, deletedCount: raw ? 1 : 0 };
      });
    };
    Model.deleteMany = function (filter) {
      return delay(10).then(function () {
        var before = store.length;
        store = store.filter(function (d) { return !matchesFilter(d, filter || {}); });
        return { acknowledged: true, deletedCount: before - store.length };
      });
    };

    models[name] = Model;
    return Model;
  }

  var mongoose = {
    Schema: Schema,
    Types: { ObjectId: function (v) { return v ? String(v) : newObjectIdString(); } },
    model: model,
    models: models,
    connection: connection,
    isValidObjectId: isValidObjectId,
    Error: { ValidationError: ValidationError, CastError: CastError },
    set: function () { return mongoose; },
    connect: function (uri) {
      return delay(120).then(function () {
        if (!uri || typeof uri !== 'string') {
          var e = new Error('The `uri` parameter to `openUri()` must be a string, got "' + typeof uri + '". Make sure the first parameter to `mongoose.connect()` is a string (did you load MONGO_URI with dotenv?).');
          e.name = 'MongooseError';
          throw e;
        }
        if (!/^mongodb(\+srv)?:\/\//.test(uri)) {
          var e2 = new Error('Invalid scheme, expected connection string to start with "mongodb://" or "mongodb+srv://"');
          e2.name = 'MongoParseError';
          throw e2;
        }
        var host = uri.replace(/^mongodb(\+srv)?:\/\//, '').replace(/^[^@]*@/, '').split('/')[0].split('?')[0];
        connection.readyState = 1;
        connection.host = host;
        connection.name = (uri.split('/')[3] || 'test').split('?')[0] || 'test';
        return { connection: connection };
      });
    },
    disconnect: function () { connection.readyState = 0; return Promise.resolve(); },
  };
  mongoose.Schema.Types.ObjectId = Types.ObjectId;

  // ---------------------------------------------------------------------------
  // util
  // ---------------------------------------------------------------------------
  var util = {
    promisify: function (fn) {
      return function () {
        var args = Array.prototype.slice.call(arguments);
        return new Promise(function (resolve, reject) {
          fn.apply(null, args.concat([function (err, v) { if (err) reject(err); else resolve(v); }]));
        });
      };
    },
    inspect: function (v) { try { return JSON.stringify(v, null, 2); } catch (e) { return String(v); } },
    format: function () { return Array.prototype.slice.call(arguments).join(' '); },
  };

  // ---------------------------------------------------------------------------
  // CommonJS module system
  // ---------------------------------------------------------------------------
  var BUILTINS = {
    express: express,
    cors: cors,
    dotenv: dotenv,
    'dotenv/config': (function () { return { __lazy: true }; })(),
    bcrypt: bcrypt,
    bcryptjs: bcrypt,
    jsonwebtoken: jwt,
    mongoose: mongoose,
    fs: fs,
    'fs/promises': fs.promises,
    path: path,
    os: os,
    events: Object.assign(EventEmitter, { EventEmitter: EventEmitter }),
    http: http,
    util: util,
  };
  var NOT_INSTALLED_HINT = {
    morgan: 'This lab does not include morgan. Write your own logger middleware instead!',
    helmet: 'helmet is not available in this lab.',
  };

  var cache = {};

  function resolveFile(fromDir, request) {
    var base = normalize((fromDir ? fromDir + '/' : '') + request);
    var candidates = [base, base + '.js', base + '.json', base + '/index.js'];
    for (var i = 0; i < candidates.length; i++) if (candidates[i] in vfs) return candidates[i];
    return null;
  }

  function makeRequire(fromFile) {
    var fromDir = dirname(fromFile);
    return function require(request) {
      var name = String(request).replace(/^node:/, '');
      if (name === 'dotenv/config') { dotenv.config(); return {}; }
      if (Object.prototype.hasOwnProperty.call(BUILTINS, name)) return BUILTINS[name];
      if (name.charAt(0) === '.' || name.charAt(0) === '/') {
        var file = resolveFile(fromDir, name);
        if (!file) {
          var e = new Error("Cannot find module '" + request + "'\nRequire stack:\n- /app/" + fromFile +
            '\n(Files in this lab: ' + Object.keys(vfs).filter(function (f) { return /\.js(on)?$/.test(f); }).join(', ') + ')');
          e.code = 'MODULE_NOT_FOUND';
          throw e;
        }
        return loadModule(file);
      }
      var err = new Error("Cannot find module '" + request + "'" + (NOT_INSTALLED_HINT[name] ? ' — ' + NOT_INSTALLED_HINT[name] : ' (it is not installed in this lab environment)'));
      err.code = 'MODULE_NOT_FOUND';
      throw err;
    };
  }

  function loadModule(file) {
    if (cache[file]) return cache[file].exports;
    if (/\.json$/.test(file)) {
      var data = JSON.parse(vfs[file]);
      cache[file] = { exports: data };
      return data;
    }
    var module = { exports: {}, id: file, filename: '/app/' + file, loaded: false };
    cache[file] = module;
    var fn;
    try {
      fn = new Function('require', 'module', 'exports', '__filename', '__dirname', 'process',
        vfs[file] + '\n//# sourceURL=' + file);
    } catch (syntaxErr) {
      var line = findSyntaxErrorLine(vfs[file]);
      var e = new SyntaxError(syntaxErr.message + (line ? ' (' + file + ':' + line + ')' : ' (in ' + file + ')'));
      e.labFile = file;
      e.labLine = line;
      delete cache[file];
      throw e;
    }
    fn.call(module.exports, makeRequire(file), module, module.exports, '/app/' + file, '/app/' + (dirname(file) || ''), processObj);
    module.loaded = true;
    return module.exports;
  }

  // Finds the line of a syntax error by letting the browser parse the code as a classic script.
  function findSyntaxErrorLine(code) {
    var line = null;
    function onErr(e) { line = e.lineno; e.preventDefault(); }
    window.addEventListener('error', onErr);
    var s = document.createElement('script');
    s.textContent = 'function __labSyntaxCheck__(require,module,exports){\n' + code + '\n}';
    document.head.appendChild(s);
    s.remove();
    window.removeEventListener('error', onErr);
    return line ? line - 1 : null;
  }

  function reportError(err, prefix) {
    if (window.__labReportError) window.__labReportError(err, prefix);
    else post({ type: 'console', level: 'error', text: (prefix ? prefix + '\n' : '') + String(err && err.stack || err) });
  }

  function runSafely(fn) {
    try {
      var r = fn();
      if (r && typeof r.then === 'function') r.then(null, function (e) { if (!(e instanceof ProcessExit)) reportError(e); });
    } catch (e) {
      if (!(e instanceof ProcessExit)) reportError(e);
    }
  }

  // Requests from the parent page
  window.addEventListener('message', function (event) {
    var d = event.data;
    if (!d || d.source !== 'wcc-lab-parent') return;
    if (d.type === 'request') handleIncoming(d);
  });

  // Uncaught async errors (e.g. inside setTimeout) behave like Node: crash the process.
  window.addEventListener('unhandledrejection', function (e) {
    if (e.reason instanceof ProcessExit) { e.preventDefault(); return; }
  });

  // Boot
  setTimeout(function () {
    post({ type: 'console', level: 'system', text: '$ node ' + ENTRY });
    try {
      if (!(normalize(ENTRY) in vfs)) throw new Error("Cannot find module '/app/" + ENTRY + "'");
      loadModule(normalize(ENTRY));
    } catch (err) {
      if (err instanceof ProcessExit) return;
      reportError(err);
      exited = true;
      post({ type: 'crashed' });
      return;
    }
    post({ type: 'booted' });
  }, 0);
})();
