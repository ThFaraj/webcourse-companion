// src/lab/runtimes.js — Builds the document that runs inside a lab's sandboxed preview <iframe>.
//
// Every lab has a "mode" that decides how the learner's code runs:
//   html  → the code IS a web page (HTML + <style> + <script>), shown live as you type
//   js    → plain JavaScript; console output appears in the Console panel
//   react → JSX components compiled in the browser with Babel and rendered with React
//   node  → Node.js + Express code run by a simulator; you send requests to it from the Requests panel
//
// The iframe uses sandbox="allow-scripts ..." WITHOUT allow-same-origin, so learner code can never
// touch this website's cookies, storage or Firebase session. It talks to the page only via postMessage.

import consoleBridge from './runtime/console-bridge.js?raw';
import nodeSim from './runtime/node-sim.js?raw';
import reactHost from './runtime/react-host.js?raw';

export const SANDBOX = 'allow-scripts allow-forms allow-modals';

// Escapes text so it can live inside an inline <script> without ending it early.
function scriptSafe(js) {
  return String(js).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
}

function globals(channel, extra) {
  const vars = { __LAB_CHANNEL__: channel, ...extra };
  return Object.entries(vars)
    .map(([k, v]) => `window.${k}=${scriptSafe(JSON.stringify(v))};`)
    .join('');
}

function countLines(text) {
  return (String(text).match(/\n/g) || []).length;
}

const BASE_PREVIEW_CSS = `
  :root { color-scheme: light; }
  body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; margin: 0; padding: 16px; color: #0f172a; background: #fff; line-height: 1.5; }
  #lab-error-overlay { position: fixed; inset: 0; background: #fff5f5; color: #7f1d1d; padding: 18px; overflow: auto; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; z-index: 99999; }
  #lab-error-overlay strong { display: block; font-size: 15px; margin-bottom: 8px; color: #b91c1c; font-family: system-ui, sans-serif; }
  #lab-error-overlay pre { white-space: pre-wrap; font-size: 12.5px; margin: 0; }
`;

const REACT_PREVIEW_CSS = `
  button { font: inherit; padding: 6px 12px; border-radius: 8px; border: 1px solid #94a3b8; background: #f8fafc; cursor: pointer; }
  button:hover { background: #e2e8f0; }
  button:disabled { opacity: .5; cursor: not-allowed; }
  input, select, textarea { font: inherit; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 6px; }
  table { border-collapse: collapse; } th, td { border: 1px solid #cbd5e1; padding: 6px 10px; text-align: left; }
  a { color: #1d4ed8; }
`;

function vendorUrl(file) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/lab-vendor/${file}`;
}

/**
 * Builds the srcdoc string for a lab preview.
 * @param {object} opts
 * @param {'html'|'js'|'react'|'node'} opts.mode
 * @param {Record<string,string>} opts.files  file name → contents
 * @param {string} opts.entry                  file that starts the program
 * @param {string} opts.channel                id that tags this run's messages
 */
export function buildPreviewDoc({ mode, files, entry, channel }) {
  if (mode === 'html') {
    const page = files[entry] ?? '';
    // The bridge adds lines above the learner's code; tell it how many so error line numbers match the editor.
    const bridge = scriptSafe(consoleBridge);
    const head = `<script>${globals(channel, { __LAB_MODE__: 'html', __LAB_LINE_OFFSET__: countLines(bridge) })}</script><script>${bridge}</script>`;
    // Put our bridge inside <head> when the learner wrote a full document, so <!DOCTYPE html> stays first.
    const headMatch = /<head(\s[^>]*)?>/i.exec(page); // <head>, but not <header>
    if (headMatch) {
      const at = headMatch.index + headMatch[0].length;
      return page.slice(0, at) + head + page.slice(at);
    }
    const doctype = /^\s*<!DOCTYPE[^>]*>/i.exec(page);
    if (doctype) return doctype[0] + head + page.slice(doctype[0].length);
    return head + page;
  }

  if (mode === 'js') {
    const code = files[entry] ?? '';
    const runner = `
      (function(){
        var code = ${scriptSafe(JSON.stringify(code))};
        var fn;
        try {
          fn = new Function(code + '\\n//# sourceURL=${entry}');
        } catch (err) {
          var line = null;
          var onErr = function (e) { line = e.lineno; e.preventDefault(); };
          window.addEventListener('error', onErr);
          var s = document.createElement('script');
          s.textContent = 'function __labSyntaxCheck__(){\\n' + code + '\\n}';
          document.head.appendChild(s); s.remove();
          window.removeEventListener('error', onErr);
          parent.postMessage({ source: 'wcc-lab', channel: window.__LAB_CHANNEL__, type: 'console', level: 'error',
            text: 'SyntaxError: ' + err.message + (line ? '  (${entry}:' + (line - 1) + ')' : '') }, '*');
          return;
        }
        try { fn(); } catch (err) { window.__labReportError(err); }
        parent.postMessage({ source: 'wcc-lab', channel: window.__LAB_CHANNEL__, type: 'booted' }, '*');
      })();`;
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_PREVIEW_CSS}</style>
<script>${globals(channel, { __LAB_MODE__: 'js' })}</script>
<script>${scriptSafe(consoleBridge)}</script></head><body><script>${scriptSafe(runner)}</script></body></html>`;
  }

  if (mode === 'react') {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>${BASE_PREVIEW_CSS}${REACT_PREVIEW_CSS}</style>
<script>${globals(channel, { __LAB_MODE__: 'react', __LAB_FILES__: files, __LAB_ENTRY__: entry })}</script>
<script>${scriptSafe(consoleBridge)}</script>
<script src="${vendorUrl('react.development.js')}"></script>
<script src="${vendorUrl('react-dom.development.js')}"></script>
<script src="${vendorUrl('router.umd.min.js')}"></script>
<script src="${vendorUrl('react-router.production.min.js')}"></script>
<script src="${vendorUrl('react-router-dom.production.min.js')}"></script>
<script src="${vendorUrl('babel.min.js')}"></script>
${Object.values(files).some((code) => /from\s+['"](chart\.js|react-chartjs-2)['"]/.test(code)) ? `<script src="${vendorUrl('chart.umd.min.js')}"></script>` : ''}
</head><body><div id="root"></div><script>${scriptSafe(reactHost)}</script></body></html>`;
  }

  // node
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<script>${globals(channel, { __LAB_MODE__: 'node', __LAB_FILES__: files, __LAB_ENTRY__: entry })}</script>
<script>${scriptSafe(consoleBridge)}</script></head><body><script>${scriptSafe(nodeSim)}</script></body></html>`;
}

export { countLines };
