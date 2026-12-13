// src/components/lab/LabWorkspace.jsx — The full-screen lab environment used by every lab on the site.
//
//   ┌──────────────┬──────────────────────────┬─────────────────┐
//   │ Story &      │ Code editor (file tabs)  │ Live preview /  │
//   │ steps        │                          │ console /       │
//   │ (toggle)     │                          │ requests (toggle)│
//   └──────────────┴──────────────────────────┴─────────────────┘
//
// The learner's code runs in a sandboxed <iframe> (see src/lab/runtimes.js). The iframe sends console
// output, errors and server responses back with postMessage; we listen with a single useEffect.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CodeEditor from './CodeEditor';
import StoryPanel from './StoryPanel';
import PreviewPane from './PreviewPane';
import { buildPreviewDoc, SANDBOX } from '../../lab/runtimes';
import {
  clearSavedFiles,
  loadSavedFiles,
  readPref,
  saveFiles,
  solutionFiles,
  starterFiles,
  writePref,
} from '../../lab/labModel';
import { useTheme } from '../../context/ThemeContext';

const AUTO_RUN_MODES = new Set(['html', 'react']);
const MAX_LOGS = 400;
const REQUEST_TIMEOUT_MS = 6000;

function useIsNarrow(query = '(max-width: 900px)') {
  const [narrow, setNarrow] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return narrow;
}

// A thin draggable bar between panes. `onDrag` receives the pointer's horizontal movement in px.
function Resizer({ onDrag, onDragState, label }) {
  const startX = useRef(0);

  function handlePointerDown(e) {
    e.preventDefault();
    startX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    onDragState(true);
  }
  function handlePointerMove(e) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - startX.current;
    startX.current = e.clientX;
    onDrag(dx);
  }
  function handlePointerUp(e) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    onDragState(false);
  }
  function handleKeyDown(e) {
    if (e.key === 'ArrowLeft') onDrag(-24);
    if (e.key === 'ArrowRight') onDrag(24);
  }

  return (
    <div
      className="lab-resizer"
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
    />
  );
}

export default function LabWorkspace({ lab, moduleData, isCompleted, onToggleComplete, prevLab, nextLab }) {
  const { theme } = useTheme() || { theme: 'dark' };
  const isNarrow = useIsNarrow();

  // ---- Code files ---------------------------------------------------------------------------
  const [files, setFiles] = useState(() => loadSavedFiles(lab));
  const [activeFile, setActiveFile] = useState(lab.entry);
  const [backup, setBackup] = useState(null); // learner's code saved before "Load solution"

  // ---- Panels ---------------------------------------------------------------------------------
  const [showStory, setShowStory] = useState(() => readPref('showStory', true));
  const [showPreview, setShowPreview] = useState(() => readPref('showPreview', true));
  const [storyWidth, setStoryWidth] = useState(() => readPref('storyWidth', 380));
  const [previewWidth, setPreviewWidth] = useState(() => readPref('previewWidth', 520));
  const [resizing, setResizing] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [mobileTab, setMobileTab] = useState('story');

  // ---- Running ------------------------------------------------------------------------------
  const [run, setRun] = useState(() => ({ id: 1, files: loadSavedFiles(lab) }));
  const [logs, setLogs] = useState([]);
  const [server, setServer] = useState(null); // { port } when a Node lab is listening
  const [routePath, setRoutePath] = useState('/');
  const [responses, setResponses] = useState([]);
  const [previewTab, setPreviewTab] = useState(lab.mode === 'node' ? 'requests' : lab.mode === 'js' ? 'console' : 'preview');
  const iframeRef = useRef(null);
  const pending = useRef(new Map());
  const channel = `${lab.id}::${run.id}`;
  const channelRef = useRef(channel);
  channelRef.current = channel;

  // Save preferences whenever they change
  useEffect(() => writePref('showStory', showStory), [showStory]);
  useEffect(() => writePref('showPreview', showPreview), [showPreview]);
  useEffect(() => writePref('storyWidth', storyWidth), [storyWidth]);
  useEffect(() => writePref('previewWidth', previewWidth), [previewWidth]);

  // Save the learner's code (debounced) so a refresh never loses work
  useEffect(() => {
    const t = setTimeout(() => saveFiles(lab.id, files), 400);
    return () => clearTimeout(t);
  }, [files, lab.id]);

  const runNow = useCallback(
    (nextFiles) => {
      // Any request still waiting belongs to the old server — answer it so the UI doesn't hang
      pending.current.forEach(({ resolve, timer }) => {
        clearTimeout(timer);
        resolve({ error: 'The server restarted before it answered.' });
      });
      pending.current.clear();
      setLogs([]);
      setServer(null);
      setRoutePath('/');
      setRun((prev) => ({ id: prev.id + 1, files: nextFiles || files }));
    },
    [files]
  );

  // Live preview: HTML and React re-run shortly after the learner stops typing
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return undefined;
    }
    if (!AUTO_RUN_MODES.has(lab.mode)) return undefined;
    const t = setTimeout(() => runNow(files), lab.mode === 'react' ? 750 : 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  // One listener for everything the preview iframe tells us
  useEffect(() => {
    function onMessage(event) {
      const d = event.data;
      if (!d || d.source !== 'wcc-lab' || d.channel !== channelRef.current) return;
      if (iframeRef.current && event.source !== iframeRef.current.contentWindow) return;

      switch (d.type) {
        case 'console':
          setLogs((prev) =>
            [...prev, { id: Math.random(), level: d.level, text: d.text, rows: d.rows }].slice(-MAX_LOGS)
          );
          break;
        case 'clear':
          setLogs([]);
          break;
        case 'listening':
          setServer({ port: d.port });
          setLogs((prev) => [...prev, { id: Math.random(), level: 'system', text: `🟢 Server is listening on http://localhost:${d.port}` }]);
          break;
        case 'crashed':
          setServer(null);
          break;
        case 'location':
          setRoutePath(d.path);
          break;
        case 'response': {
          const entry = pending.current.get(d.id);
          if (entry) {
            clearTimeout(entry.timer);
            pending.current.delete(d.id);
            entry.resolve(d);
          }
          break;
        }
        default:
          break;
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const srcDoc = useMemo(
    () => buildPreviewDoc({ mode: lab.mode, files: run.files, entry: lab.entry, channel }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [run.id, lab.id]
  );

  // ---- Node: send an HTTP-like request into the simulated server --------------------------------
  const sendRequest = useCallback((req) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const startedAt = new Date();
    const promise = new Promise((resolve) => {
      const timer = setTimeout(() => {
        pending.current.delete(id);
        resolve({
          error:
            'No response after 6 seconds — the request is hanging. Every request must finish with res.json() / res.send(), or pass control on with next() or next(err).',
        });
      }, REQUEST_TIMEOUT_MS);
      pending.current.set(id, { resolve, timer });
    });
    iframeRef.current?.contentWindow?.postMessage(
      { source: 'wcc-lab-parent', type: 'request', id, ...req },
      '*'
    );
    promise.then((res) => {
      setResponses((prev) => [{ key: id, request: req, at: startedAt, ...res }, ...prev].slice(0, 30));
    });
    return promise;
  }, []);

  const navigatePreview = useCallback((to) => {
    iframeRef.current?.contentWindow?.postMessage({ source: 'wcc-lab-parent', type: 'navigate', to }, '*');
  }, []);

  // ---- File actions ---------------------------------------------------------------------------
  function updateFile(name, code) {
    setFiles((prev) => ({ ...prev, [name]: code }));
  }

  function resetToStarter() {
    if (!window.confirm('Reset every file in this lab back to the starter code? Your changes will be lost.')) return;
    const fresh = starterFiles(lab);
    clearSavedFiles(lab.id);
    setBackup(null);
    setFiles(fresh);
    runNow(fresh);
  }

  function loadSolution() {
    setBackup(files);
    const sol = solutionFiles(lab);
    setFiles(sol);
    runNow(sol);
    if (isNarrow) setMobileTab('code');
  }

  function restoreBackup() {
    if (!backup) return;
    setFiles(backup);
    runNow(backup);
    setBackup(null);
  }

  // ---- Resizing -------------------------------------------------------------------------------
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const dragStory = (dx) => setStoryWidth((w) => clamp(w + dx, 260, 640));
  const dragPreview = (dx) => setPreviewWidth((w) => clamp(w - dx, 300, 980));

  // Keyboard shortcut: Ctrl/Cmd + Enter runs the code from anywhere in the workspace
  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !e.defaultPrevented) {
        e.preventDefault();
        runNow(files);
      }
      if (e.key === 'Escape' && focusMode) setFocusMode(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [files, focusMode, runNow]);

  const fileNames = lab.files.map((f) => f.name);
  const activeMeta = lab.files.find((f) => f.name === activeFile) || lab.files[0];
  const errorCount = logs.filter((l) => l.level === 'error').length;

  const storyVisible = isNarrow ? mobileTab === 'story' : showStory;
  const editorVisible = isNarrow ? mobileTab === 'code' : true;
  const previewVisible = isNarrow ? mobileTab === 'preview' : showPreview;

  const modeLabel = {
    html: 'Live web page',
    js: 'JavaScript console',
    react: 'React app',
    node: 'Node.js + Express server',
  }[lab.mode];

  return (
    <section
      className={`lab-workspace${resizing ? ' is-resizing' : ''}${focusMode ? ' is-focus' : ''}`}
      style={{
        '--lab-story-w': `${storyWidth}px`,
        '--lab-preview-w': `${previewWidth}px`,
      }}
      aria-label={`${lab.number}: ${lab.title}`}
    >
      {/* Toolbar */}
      <div className="lab-toolbar">
        <div className="lab-toolbar-group">
          <span className="lab-toolbar-title">
            <strong>{lab.number}</strong>
            <span className="lab-toolbar-sub">{modeLabel}</span>
          </span>
        </div>

        {isNarrow && (
          <div className="lab-mobile-tabs" role="tablist" aria-label="Lab panels">
            {[
              ['story', 'Story'],
              ['code', 'Code'],
              ['preview', lab.mode === 'node' ? 'Server' : lab.mode === 'js' ? 'Console' : 'Preview'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mobileTab === key}
                className={`lab-tool-btn${mobileTab === key ? ' is-on' : ''}`}
                onClick={() => setMobileTab(key)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="lab-toolbar-group">
          <button type="button" className="lab-run-btn" onClick={() => runNow(files)} title="Run (Ctrl/⌘ + Enter)">
            ▶ Run{lab.mode === 'node' ? ' server' : ''}
          </button>
          <button type="button" className="lab-tool-btn" onClick={resetToStarter} title="Reset all files to the starter code">
            ↺ Reset
          </button>
          <button
            type="button"
            className={`lab-tool-btn${focusMode ? ' is-on' : ''}`}
            onClick={() => setFocusMode((v) => !v)}
            aria-pressed={focusMode}
            title={focusMode ? 'Exit full screen (Esc)' : 'Full screen'}
          >
            {focusMode ? '⤡ Exit' : '⤢ Full screen'}
          </button>
        </div>
      </div>

      {/* Panes */}
      <div className="lab-panes">
        {/* Story collapsed → a slim rail on the left edge brings it back */}
        {!isNarrow && !showStory && (
          <button
            type="button"
            className="lab-edge-rail lab-edge-left"
            onClick={() => setShowStory(true)}
            aria-label="Show the story panel"
            title="Show the story panel"
          >
            <span aria-hidden="true">»</span>
            <span className="lab-edge-label">Story</span>
          </button>
        )}
        {storyVisible && (
          <StoryPanel
            onCollapse={isNarrow ? null : () => setShowStory(false)}
            lab={lab}
            moduleData={moduleData}
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onLoadSolution={loadSolution}
            onRestoreBackup={backup ? restoreBackup : null}
            prevLab={prevLab}
            nextLab={nextLab}
          />
        )}
        {storyVisible && !isNarrow && (
          <Resizer label="Resize story panel" onDrag={dragStory} onDragState={setResizing} />
        )}

        {editorVisible && (
          <div className="lab-editor-pane">
            <div className="lab-file-tabs" role="tablist" aria-label="Files">
              {fileNames.map((name) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={name === activeMeta.name}
                  className={`lab-file-tab${name === activeMeta.name ? ' is-active' : ''}`}
                  onClick={() => setActiveFile(name)}
                >
                  {name}
                  {lab.files.find((f) => f.name === name)?.readOnly && <span className="lab-file-lock"> 🔒</span>}
                </button>
              ))}
              <span className="lab-file-hint">Ctrl/⌘ + Enter to run</span>
            </div>
            <div className="lab-editor-wrap">
              <CodeEditor
                key={`${lab.id}-${activeMeta.name}`}
                value={files[activeMeta.name] ?? ''}
                onChange={(code) => updateFile(activeMeta.name, code)}
                fileName={activeMeta.name}
                dark={theme === 'dark'}
                readOnly={activeMeta.readOnly}
                onRun={() => runNow()}
              />
            </div>
          </div>
        )}

        {previewVisible && !isNarrow && (
          <Resizer label="Resize preview panel" onDrag={dragPreview} onDragState={setResizing} />
        )}
        {/* The iframe stays mounted even when the preview is hidden, so a Node server keeps running */}
        <PreviewPane
          hidden={!previewVisible}
          lab={lab}
          srcDoc={srcDoc}
          runId={run.id}
          iframeRef={iframeRef}
          sandbox={SANDBOX}
          logs={logs}
          errorCount={errorCount}
          onClearLogs={() => setLogs([])}
          tab={previewTab}
          onTab={setPreviewTab}
          server={server}
          onSendRequest={sendRequest}
          responses={responses}
          onClearResponses={() => setResponses([])}
          routePath={routePath}
          onNavigate={navigatePreview}
          onRun={() => runNow(files)}
          onCollapse={isNarrow ? null : () => setShowPreview(false)}
        />
        {/* Preview collapsed → a slim rail on the right edge brings it back */}
        {!isNarrow && !showPreview && (
          <button
            type="button"
            className="lab-edge-rail lab-edge-right"
            onClick={() => setShowPreview(true)}
            aria-label="Show the preview panel"
            title="Show the preview panel"
          >
            <span aria-hidden="true">«</span>
            <span className="lab-edge-label">{lab.mode === 'node' ? 'Server' : lab.mode === 'js' ? 'Console' : 'Preview'}</span>
          </button>
        )}
      </div>
    </section>
  );
}
