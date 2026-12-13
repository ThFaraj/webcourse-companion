// src/components/lab/CodeEditor.jsx — The lab's code editor (CodeMirror 6 wrapped in a React component).
//
// CodeMirror is not a React library, so we use the standard "wrap an imperative widget" pattern:
//   - useRef gives us a <div> to mount the editor into, and remembers the editor instance
//   - useEffect creates the editor once, and destroys it when the component unmounts (cleanup!)
//   - a second useEffect pushes new text into the editor when the parent changes `value`
//     (e.g. "Reset" or "Load solution"), without re-creating the whole editor.

import { useEffect, useRef } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState, Compartment } from '@codemirror/state';
import { keymap } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { html } from '@codemirror/lang-html';
import { javascript } from '@codemirror/lang-javascript';
import { css } from '@codemirror/lang-css';
import { oneDark } from '@codemirror/theme-one-dark';

function languageFor(fileName) {
  if (/\.html?$/.test(fileName)) return html();
  if (/\.css$/.test(fileName)) return css();
  if (/\.jsx$/.test(fileName)) return javascript({ jsx: true });
  if (/\.(js|mjs|cjs)$/.test(fileName)) return javascript();
  return [];
}

const lightTheme = EditorView.theme({
  '&': { backgroundColor: '#ffffff' },
  '.cm-gutters': { backgroundColor: '#f8fafc', color: '#94a3b8', borderRight: '1px solid #e2e8f0' },
  '.cm-activeLineGutter': { backgroundColor: '#eef2ff' },
  '.cm-activeLine': { backgroundColor: '#f8faff' },
});

const baseTheme = EditorView.theme({
  '&': { height: '100%', fontSize: '14px' },
  '.cm-scroller': { fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", lineHeight: '1.6' },
  '.cm-content': { paddingBottom: '40vh' },
  '&.cm-focused': { outline: 'none' },
});

export default function CodeEditor({ value, onChange, fileName, dark, onRun, readOnly = false }) {
  const hostRef = useRef(null);
  const viewRef = useRef(null);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);
  const langCompartment = useRef(new Compartment());
  const themeCompartment = useRef(new Compartment());

  // Keep the latest callbacks without re-creating the editor
  onChangeRef.current = onChange;
  onRunRef.current = onRun;

  // 1) Create the editor once
  useEffect(() => {
    const view = new EditorView({
      parent: hostRef.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          keymap.of([
            indentWithTab,
            {
              key: 'Mod-Enter',
              run: () => {
                onRunRef.current?.();
                return true;
              },
            },
          ]),
          baseTheme,
          langCompartment.current.of(languageFor(fileName)),
          themeCompartment.current.of(dark ? oneDark : lightTheme),
          EditorState.readOnly.of(readOnly),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) onChangeRef.current?.(update.state.doc.toString());
          }),
        ],
      }),
    });
    viewRef.current = view;
    return () => view.destroy(); // cleanup when the component unmounts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2) Outside changes to `value` (reset / load solution / switch file) replace the document
  useEffect(() => {
    const view = viewRef.current;
    if (view && value !== view.state.doc.toString()) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } });
    }
  }, [value]);

  // 3) Language follows the open file; colours follow the site theme
  useEffect(() => {
    viewRef.current?.dispatch({ effects: langCompartment.current.reconfigure(languageFor(fileName)) });
  }, [fileName]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: themeCompartment.current.reconfigure(dark ? oneDark : lightTheme) });
  }, [dark]);

  return <div ref={hostRef} className="lab-editor-host" />;
}
