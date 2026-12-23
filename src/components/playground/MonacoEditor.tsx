"use client";

import { loader, type Monaco } from "@monaco-editor/react";
import type { editor as MonacoEditorTypes } from "monaco-editor";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type MonacoApi = Monaco;
export type CodeEditor = MonacoEditorTypes.IStandaloneCodeEditor;
type EditorOptions = MonacoEditorTypes.IStandaloneEditorConstructionOptions;

type Props = {
  value: string;
  language: string;
  theme: string;
  options?: EditorOptions;
  loading?: ReactNode;
  beforeMount?: (monaco: MonacoApi) => void;
  /** Called once per editor instance. Return a function to run when that instance is disposed. */
  onMount?: (editor: CodeEditor, monaco: MonacoApi) => void | (() => void);
  onChange?: (value: string) => void;
};

// A minimal Monaco wrapper that creates the editor in one effect and disposes
// it in that effect's cleanup.
//
// The site uses `cacheComponents`, so Next.js hides a route in React's
// <Activity> when you navigate away and re-runs its effects when you come
// back. @monaco-editor/react disposes its editor on hide but then keeps using
// the disposed instance on show, which crashes the page. Here every show
// builds a fresh editor from the current value, so it is safe to hide.
export default function MonacoEditor({
  value,
  language,
  theme,
  options,
  loading,
  beforeMount,
  onMount,
  onChange,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<CodeEditor | null>(null);
  const monacoRef = useRef<MonacoApi | null>(null);
  const applyingValueRef = useRef(false);
  // Texts the editor reported through onChange that the `value` prop has not
  // caught up with yet. While typing fast the prop lags a few keystrokes
  // behind; those stale echoes must not be written back, or they would erase
  // what was just typed.
  const pendingRef = useRef(new Set<string>());
  const [ready, setReady] = useState(false);

  // The create effect runs once per show, so it reads the latest props from a ref.
  const propsRef = useRef({ value, language, theme, options, beforeMount, onMount, onChange });
  useEffect(() => {
    propsRef.current = { value, language, theme, options, beforeMount, onMount, onChange };
  });

  useEffect(() => {
    let disposed = false;
    let editor: CodeEditor | null = null;
    let cleanupMount: void | (() => void);
    const init = loader.init();

    init
      .then((monaco) => {
        const container = containerRef.current;
        if (disposed || !container) return;
        const p = propsRef.current;
        p.beforeMount?.(monaco);
        const model = monaco.editor.createModel(p.value, p.language);
        const created = monaco.editor.create(container, { ...p.options, model, theme: p.theme, automaticLayout: true });
        editor = created;
        editorRef.current = created;
        pendingRef.current.clear();
        monacoRef.current = monaco;
        created.onDidChangeModelContent(() => {
          if (applyingValueRef.current) return;
          const text = created.getValue();
          pendingRef.current.add(text);
          propsRef.current.onChange?.(text);
        });
        setReady(true);
        cleanupMount = p.onMount?.(created, monaco);
      })
      .catch((err: { type?: string }) => {
        if (err?.type !== "cancelation") console.error("Monaco failed to load:", err);
      });

    return () => {
      disposed = true;
      init.cancel();
      cleanupMount?.();
      if (editor) {
        const model = editor.getModel();
        editor.dispose();
        model?.dispose();
      }
      editorRef.current = null;
      monacoRef.current = null;
      setReady(false);
    };
  }, []);

  // Push outside changes (reset, restore a version) into the editor, keeping undo history.
  useEffect(() => {
    const editor = editorRef.current;
    const model = editor?.getModel();
    if (!editor || !model) return;
    const pending = pendingRef.current;
    if (value === editor.getValue()) {
      pending.clear();
      return;
    }
    if (pending.has(value)) return;
    pending.clear();
    applyingValueRef.current = true;
    editor.executeEdits("", [{ range: model.getFullModelRange(), text: value, forceMoveMarkers: true }]);
    editor.pushUndoStop();
    applyingValueRef.current = false;
  }, [value, ready]);

  useEffect(() => {
    if (ready) monacoRef.current?.editor.setTheme(theme);
  }, [theme, ready]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {!ready && loading}
      <div ref={containerRef} style={{ width: "100%", height: "100%", display: ready ? "block" : "none" }} />
    </div>
  );
}
