// src/components/lab/PreviewPane.jsx — Right panel of the lab: what the learner's code DOES.
//   html / react → live page preview (+ console)
//   js           → console output
//   node         → a request sender (like Postman/Thunder Client) + the server's terminal output

import { useEffect, useRef, useState } from 'react';

const BODY_METHODS = new Set(['POST', 'PUT', 'PATCH']);

function ConsoleView({ logs, emptyText }) {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [logs.length]);

  if (logs.length === 0) return <div className="lab-console lab-console-empty">{emptyText}</div>;
  return (
    <div className="lab-console" role="log" aria-live="polite">
      {logs.map((l) =>
        l.level === 'table' && Array.isArray(l.rows) ? (
          <div key={l.id} className="lab-log lab-log-table">
            <table>
              <thead>
                <tr>
                  {Object.keys(l.rows[0] || {}).map((k) => (
                    <th key={k}>{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {l.rows.map((r, i) => (
                  <tr key={i}>
                    {Object.keys(l.rows[0] || {}).map((k) => (
                      <td key={k}>{typeof r[k] === 'object' ? JSON.stringify(r[k]) : String(r[k])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div key={l.id} className={`lab-log lab-log-${l.level}`}>
            {l.text}
          </div>
        )
      )}
      <div ref={endRef} />
    </div>
  );
}

function prettyBody(body, headers) {
  if (body === undefined || body === null || body === '') return '(empty body)';
  const ct = (headers && (headers['content-type'] || '')) || '';
  if (ct.includes('json') || /^[[{]/.test(body)) {
    try {
      return JSON.stringify(JSON.parse(body), null, 2);
    } catch {
      return body;
    }
  }
  return body;
}

function statusClass(status) {
  if (!status) return 'is-error';
  if (status < 300) return 'is-ok';
  if (status < 400) return 'is-redirect';
  if (status < 500) return 'is-client';
  return 'is-error';
}

function RequestPanel({ lab, server, onSend, responses, onClear, onRun }) {
  const presets = lab.requests;
  const [method, setMethod] = useState(presets[0]?.method || 'GET');
  const [path, setPath] = useState(presets[0]?.path || '/');
  const [auth, setAuth] = useState('');
  const [body, setBody] = useState(
    presets[0]?.body ? JSON.stringify(presets[0].body, null, 2) : ''
  );
  const [busy, setBusy] = useState(false);
  const [bodyError, setBodyError] = useState('');

  // The newest token any response returned — one click puts it in the Authorization header
  const lastToken = responses
    .map((r) => {
      try {
        return JSON.parse(r.body || '{}').token;
      } catch {
        return null;
      }
    })
    .find(Boolean);

  // The newest document id any response returned — '{{lastId}}' in a preset path is replaced with it
  const lastId = responses
    .map((r) => {
      try {
        const b = JSON.parse(r.body || '{}');
        return b._id || b.course?._id || b.courses?.[0]?._id || (Array.isArray(b) ? b[0]?._id || b[0]?.id : null) || b.id;
      } catch {
        return null;
      }
    })
    .find(Boolean);
  const fillPath = (p) => (lastId ? p.replace('{{lastId}}', lastId) : p);

  function applyPreset(p) {
    setMethod(p.method);
    setPath(fillPath(p.path));
    setBody(p.body ? JSON.stringify(p.body, null, 2) : '');
    if (p.auth === 'token' && lastToken) setAuth(`Bearer ${lastToken}`);
    else if (typeof p.auth === 'string' && p.auth !== 'token') setAuth(p.auth);
    else if (p.auth === null) setAuth('');
    return p;
  }

  async function send(overrides) {
    const req = overrides || { method, path, auth, body };
    let rawBody = '';
    if (BODY_METHODS.has(req.method) && req.body && req.body.trim()) {
      try {
        JSON.parse(req.body);
        setBodyError('');
      } catch {
        setBodyError('The body is not valid JSON (use "double quotes" around keys and strings).');
        return;
      }
      rawBody = req.body;
    }
    setBusy(true);
    const headers = {};
    if (rawBody) headers['Content-Type'] = 'application/json';
    if (req.auth && req.auth.trim()) headers.Authorization = req.auth.trim();
    await onSend({ method: req.method, path: req.path, headers, body: rawBody });
    setBusy(false);
  }

  function sendPreset(p) {
    applyPreset(p);
    const presetAuth =
      p.auth === 'token' ? (lastToken ? `Bearer ${lastToken}` : '') : p.auth === undefined ? auth : p.auth || '';
    send({ method: p.method, path: fillPath(p.path), auth: presetAuth, body: p.body ? JSON.stringify(p.body) : '' });
  }

  return (
    <div className="lab-requests">
      <div className={`lab-server-status ${server ? 'is-up' : ''}`}>
        {server ? (
          <>
            <span className="dot" /> Listening on <code>http://localhost:{server.port}</code>
          </>
        ) : (
          <>
            <span className="dot" /> Server is not listening.{' '}
            <button type="button" className="lab-link-btn" onClick={onRun}>
              Run it
            </button>
          </>
        )}
      </div>

      {presets.length > 0 && (
        <div className="lab-presets">
          <span className="lab-presets-label">Try these requests</span>
          <div className="lab-presets-list">
            {presets.map((p, i) => (
              <button key={i} type="button" className="lab-preset" onClick={() => sendPreset(p)} title={p.label}>
                <span className={`lab-method lab-method-${p.method.toLowerCase()}`}>{p.method}</span>
                <span className="lab-preset-path">{p.path}</span>
                {p.label && <span className="lab-preset-label">{p.label}</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      <form
        className="lab-request-form"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <div className="lab-request-line">
          <select value={method} onChange={(e) => setMethod(e.target.value)} aria-label="HTTP method">
            {['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <input value={path} onChange={(e) => setPath(e.target.value)} aria-label="Request path" spellCheck={false} />
          <button type="submit" className="lab-run-btn" disabled={busy}>
            {busy ? '…' : 'Send'}
          </button>
        </div>
        <div className="lab-request-auth">
          <input
            value={auth}
            onChange={(e) => setAuth(e.target.value)}
            placeholder="Authorization header (optional), e.g. Bearer eyJhbGci…"
            aria-label="Authorization header"
            spellCheck={false}
          />
          {lastToken && !auth.includes(lastToken) && (
            <button type="button" className="lab-link-btn" onClick={() => setAuth(`Bearer ${lastToken}`)}>
              Use last token
            </button>
          )}
        </div>
        {BODY_METHODS.has(method) && (
          <textarea
            className="lab-request-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder='JSON body, e.g. { "name": "Sara", "dept": "SWE" }'
            aria-label="JSON request body"
            spellCheck={false}
            rows={4}
          />
        )}
        {bodyError && <p className="lab-body-error">{bodyError}</p>}
      </form>

      <div className="lab-responses-head">
        <strong>Responses</strong>
        {responses.length > 0 && (
          <button type="button" className="lab-link-btn" onClick={onClear}>
            Clear
          </button>
        )}
      </div>
      <div className="lab-responses">
        {responses.length === 0 && <p className="lab-muted">Send a request to see what your server answers.</p>}
        {responses.map((r) => (
          <details key={r.key} className="lab-response" open={r === responses[0]}>
            <summary>
              <span className={`lab-status ${statusClass(r.status)}`}>{r.error ? 'NO RESPONSE' : `${r.status} ${r.statusText || ''}`}</span>
              <span className={`lab-method lab-method-${r.request.method.toLowerCase()}`}>{r.request.method}</span>
              <code className="lab-response-path">{r.request.path}</code>
              {r.ms && <span className="lab-muted">{r.ms} ms</span>}
            </summary>
            {r.error ? (
              <p className="lab-response-error">{r.error}</p>
            ) : (
              <>
                {r.headers && Object.keys(r.headers).length > 0 && (
                  <div className="lab-response-headers">
                    {Object.entries(r.headers).map(([k, v]) => (
                      <div key={k}>
                        <span>{k}:</span> {String(v)}
                      </div>
                    ))}
                  </div>
                )}
                <pre className="lab-response-body">{prettyBody(r.body, r.headers)}</pre>
              </>
            )}
          </details>
        ))}
      </div>
    </div>
  );
}

export default function PreviewPane({
  hidden,
  lab,
  srcDoc,
  runId,
  iframeRef,
  sandbox,
  logs,
  errorCount,
  onClearLogs,
  tab,
  onTab,
  server,
  onSendRequest,
  responses,
  onClearResponses,
  routePath,
  onNavigate,
  onRun,
  onCollapse,
}) {
  const [address, setAddress] = useState(routePath);
  useEffect(() => setAddress(routePath), [routePath]);

  const tabs =
    lab.mode === 'node'
      ? [
          ['requests', 'Requests'],
          ['console', 'Terminal'],
        ]
      : lab.mode === 'js'
      ? [['console', 'Console']]
      : [
          ['preview', 'Preview'],
          ['console', 'Console'],
        ];
  const current = tabs.some(([k]) => k === tab) ? tab : tabs[0][0];
  const showsPage = lab.mode === 'html' || lab.mode === 'react';
  const usesRouter = lab.mode === 'react' && lab.files.some((f) => /react-router-dom/.test(f.solutionCode));

  return (
    <div className={`lab-preview-pane${hidden ? ' is-hidden' : ''}`} aria-hidden={hidden || undefined}>
      <div className="lab-preview-tabs" role="tablist" aria-label="Output">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={current === key}
            className={`lab-file-tab${current === key ? ' is-active' : ''}`}
            onClick={() => onTab(key)}
          >
            {label}
            {key === 'console' && logs.length > 0 && (
              <span className={`lab-count${errorCount ? ' is-error' : ''}`}>{errorCount || logs.length}</span>
            )}
          </button>
        ))}
        <span className="lab-tabs-end">
          {current === 'console' && logs.length > 0 && (
            <button type="button" className="lab-link-btn" onClick={onClearLogs}>
              Clear
            </button>
          )}
          {onCollapse && (
            <button
              type="button"
              className="lab-collapse-btn"
              onClick={onCollapse}
              aria-label="Hide the preview panel"
              title="Hide the preview panel (more room for code)"
            >
              »
            </button>
          )}
        </span>
      </div>

      {usesRouter && current === 'preview' && (
        <form
          className="lab-address-bar"
          onSubmit={(e) => {
            e.preventDefault();
            onNavigate(address.startsWith('/') ? address : `/${address}`);
          }}
        >
          <button type="button" className="lab-link-btn" onClick={() => onNavigate(-1)} aria-label="Back">
            ←
          </button>
          <span className="lab-muted">localhost:5173</span>
          <input value={address} onChange={(e) => setAddress(e.target.value)} aria-label="Preview URL path" />
        </form>
      )}

      <div className="lab-preview-body">
        <iframe
          key={runId}
          ref={iframeRef}
          title={`${lab.title} — preview`}
          className={`lab-frame${showsPage && current === 'preview' ? '' : ' is-offscreen'}`}
          sandbox={sandbox}
          srcDoc={srcDoc}
        />
        {current === 'console' && (
          <ConsoleView
            logs={logs}
            emptyText={
              lab.mode === 'js'
                ? '▶ Press Run (or Ctrl/⌘ + Enter) — console.log output shows up here.'
                : lab.mode === 'node'
                ? 'Server output (console.log, errors) shows up here.'
                : 'No console output yet. console.log() from your code shows up here.'
            }
          />
        )}
        {current === 'requests' && (
          <RequestPanel
            lab={lab}
            server={server}
            onSend={onSendRequest}
            responses={responses}
            onClear={onClearResponses}
            onRun={onRun}
          />
        )}
      </div>
    </div>
  );
}
