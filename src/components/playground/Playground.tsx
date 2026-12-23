"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { CV_FILE_NAME, CV_TEMPLATE } from "@/lib/cv-template";
import { CommandPalette, type Command } from "./CommandPalette";
import MonacoEditor, { type CodeEditor, type MonacoApi } from "./MonacoEditor";
import { parseLatexErrors, registerLatex, type LatexError } from "./latex-language";


type Status = "idle" | "compiling" | "ready" | "error";
type LogLevel = "info" | "success" | "warn" | "error";
type LogEntry = { id: number; time: string; level: LogLevel; text: string; line?: number };
type Version = { id: string; savedAt: string; source: string };
type PdfResult = { url: string; ms: number; compiler: string; cached: boolean };

const STORAGE = {
  // Only real edits are stored; an untouched CV always loads the current template.
  source: "cv-playground:draft",
  legacySource: "cv-playground:source",
  versions: "cv-playground:versions",
  auto: "cv-playground:auto",
  split: "cv-playground:split",
};
const AUTO_RENDER_DELAY_MS = 1200;
const MAX_VERSIONS = 20;
const MAX_CACHED_PDFS = 8;
const PDF_NAME = "Ziad_Hamdy_CV.pdf";

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the playground still works for this visit */
  }
}

function clockTime() {
  return new Date().toLocaleTimeString([], { hour12: false });
}

function saveFile(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  a.click();
}

export default function Playground() {
  // This component only renders in the browser (see PlaygroundLoader), so the
  // initial state can come straight from localStorage.
  const [source, setSource] = useState<string>(() => readStorage(STORAGE.source, CV_TEMPLATE));
  const [versions, setVersions] = useState<Version[]>(() => readStorage(STORAGE.versions, []));
  const [autoRender, setAutoRender] = useState<boolean>(() => readStorage(STORAGE.auto, true));
  const [split, setSplit] = useState<number>(() => readStorage(STORAGE.split, 50));
  const [showExplorer, setShowExplorer] = useState(() => !window.matchMedia("(max-width: 900px)").matches);
  const [isMac] = useState(() => /Mac|iPhone|iPad/.test(navigator.userAgent));
  const [editorTheme, setEditorTheme] = useState(() =>
    document.documentElement.getAttribute("data-theme") === "light" ? "portfolio-light" : "portfolio-dark"
  );

  const [renderedSource, setRenderedSource] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [pdf, setPdf] = useState<PdfResult | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [showTerminal, setShowTerminal] = useState(true);
  const [mobileTab, setMobileTab] = useState<"editor" | "preview">("editor");
  const [paletteOpen, setPaletteOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef<HTMLDivElement>(null);
  const logsRef = useRef<HTMLOListElement>(null);
  const editorRef = useRef<CodeEditor | null>(null);
  const monacoRef = useRef<MonacoApi | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const requestedRef = useRef<string | null>(null);
  const cacheRef = useRef(new Map<string, Omit<PdfResult, "cached">>());
  const logIdRef = useRef(0);

  const mod = isMac ? "⌘" : "Ctrl+";
  const isDirty = renderedSource !== null && source !== renderedSource;

  const log = useCallback((level: LogLevel, text: string, line?: number) => {
    logIdRef.current += 1;
    const entry = { id: logIdRef.current, time: clockTime(), level, text, line };
    setLogs((prev) => [...prev.slice(-199), entry]);
  }, []);

  const setMarkers = useCallback((errors: LatexError[]) => {
    const monaco = monacoRef.current;
    const model = editorRef.current?.getModel();
    if (!monaco || !model) return;
    const lineCount = model.getLineCount();
    monaco.editor.setModelMarkers(
      model,
      "latex",
      errors
        .filter((e): e is Required<LatexError> => typeof e.line === "number" && e.line <= lineCount)
        .map((e) => ({
          severity: monaco.MarkerSeverity.Error,
          message: e.message,
          startLineNumber: e.line,
          endLineNumber: e.line,
          startColumn: 1,
          endColumn: model.getLineMaxColumn(e.line),
        }))
    );
  }, []);

  const compile = useCallback(
    async (src: string) => {
      abortRef.current?.abort();
      requestedRef.current = src;

      const cached = cacheRef.current.get(src);
      if (cached) {
        // Move to the end so the cache evicts least-recently-used first.
        cacheRef.current.delete(src);
        cacheRef.current.set(src, cached);
        setPdf({ ...cached, cached: true });
        setRenderedSource(src);
        setStatus("ready");
        setMarkers([]);
        log("info", "Source unchanged since an earlier render, so the cached PDF is shown.");
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;
      setStatus("compiling");
      log("info", "Compiling LaTeX → PDF…");
      const started = performance.now();

      try {
        const res = await fetch("/api/latex-to-pdf", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ source: src }),
          signal: controller.signal,
        });

        if (res.ok) {
          const blob = await res.blob();
          const result = {
            url: URL.createObjectURL(blob),
            ms: Math.round(performance.now() - started),
            compiler: res.headers.get("X-Compiler") ?? "server",
          };
          cacheRef.current.set(src, result);
          if (cacheRef.current.size > MAX_CACHED_PDFS) {
            const oldest = cacheRef.current.entries().next().value;
            if (oldest) {
              cacheRef.current.delete(oldest[0]);
              URL.revokeObjectURL(oldest[1].url);
            }
          }
          setPdf({ ...result, cached: false });
          setRenderedSource(src);
          setStatus("ready");
          setMarkers([]);
          log("success", `PDF ready in ${(result.ms / 1000).toFixed(1)}s via ${result.compiler}.`);
          return;
        }

        const data = (await res.json().catch(() => ({}))) as { error?: string; log?: string };
        setStatus("error");
        if (res.status === 422 && data.log) {
          const errors = parseLatexErrors(data.log);
          setMarkers(errors);
          if (errors.length === 0) {
            log("error", data.error ?? "LaTeX compilation failed.");
          }
          for (const e of errors.slice(0, 10)) {
            log("error", e.line ? `Line ${e.line}: ${e.message}` : e.message, e.line);
          }
        } else {
          log("error", data.error ?? `Compile failed (HTTP ${res.status}).`);
        }
      } catch {
        if (controller.signal.aborted) return;
        setStatus("error");
        log("error", "Could not reach the compile server. Check your connection and try again.");
      } finally {
        if (abortRef.current === controller) abortRef.current = null;
      }
    },
    [log, setMarkers]
  );

  // First render when the playground opens.
  useEffect(() => {
    log("info", "Playground ready. Edits are saved in this browser only.");
    void compile(source);
    // Only on mount; later renders come from edits or the Render button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-render shortly after typing stops.
  useEffect(() => {
    if (!autoRender || source === requestedRef.current) return;
    const timer = setTimeout(() => void compile(source), AUTO_RENDER_DELAY_MS);
    return () => clearTimeout(timer);
  }, [source, autoRender, compile]);

  // Persist edits and settings.
  useEffect(() => {
    if (source !== CV_TEMPLATE) {
      writeStorage(STORAGE.source, source);
      return;
    }
    try {
      localStorage.removeItem(STORAGE.source);
    } catch {
      /* storage blocked: nothing stored anyway */
    }
  }, [source]);

  // Earlier builds saved the template on first open, so returning visitors
  // would keep an outdated copy. Drop that old key once.
  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE.legacySource);
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => writeStorage(STORAGE.versions, versions), [versions]);
  useEffect(() => writeStorage(STORAGE.auto, autoRender), [autoRender]);

  // Follow the site's light/dark toggle.
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setEditorTheme(root.getAttribute("data-theme") === "light" ? "portfolio-light" : "portfolio-dark");
    });
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  // Keep the terminal scrolled to the newest line.
  useEffect(() => {
    const el = logsRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs]);

  // Release PDF blob URLs when leaving the page.
  useEffect(() => {
    const cache = cacheRef.current;
    return () => {
      abortRef.current?.abort();
      for (const entry of cache.values()) URL.revokeObjectURL(entry.url);
      cache.clear();
    };
  }, []);

  // ---------- Actions ----------
  const render = useCallback(() => {
    void compile(editorRef.current?.getValue() ?? source);
  }, [compile, source]);

  const saveVersion = useCallback(() => {
    const current = editorRef.current?.getValue() ?? source;
    const version: Version = {
      id: crypto.randomUUID(),
      savedAt: new Date().toLocaleString([], { dateStyle: "medium", timeStyle: "short" }),
      source: current,
    };
    setVersions((prev) => [version, ...prev].slice(0, MAX_VERSIONS));
    log("success", `Saved version (${version.savedAt}).`);
  }, [log, source]);

  const restoreVersion = useCallback(
    (version: Version) => {
      setSource(version.source);
      log("info", `Restored version from ${version.savedAt}.`);
    },
    [log]
  );

  const deleteVersion = useCallback((id: string) => {
    setVersions((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const clearVersions = useCallback(() => {
    if (versions.length === 0) return;
    if (window.confirm("Delete all saved versions?")) {
      setVersions([]);
      log("info", "Deleted all saved versions.");
    }
  }, [log, versions.length]);

  const downloadTex = useCallback(() => {
    const url = URL.createObjectURL(new Blob([source], { type: "application/x-tex" }));
    saveFile(url, CV_FILE_NAME);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [source]);

  const downloadPdf = useCallback(() => {
    if (!pdf) {
      log("warn", "Nothing to download yet. Render the PDF first.");
      return;
    }
    saveFile(pdf.url, PDF_NAME);
  }, [log, pdf]);

  const openPdf = useCallback(() => {
    if (pdf) window.open(pdf.url, "_blank", "noopener");
    else log("warn", "Nothing to open yet. Render the PDF first.");
  }, [log, pdf]);

  const copySource = useCallback(() => {
    navigator.clipboard
      .writeText(source)
      .then(() => log("success", "Copied the LaTeX source to the clipboard."))
      .catch(() => log("error", "Clipboard access was blocked by the browser."));
  }, [log, source]);

  const resetToOriginal = useCallback(() => {
    if (source === CV_TEMPLATE) return;
    if (window.confirm("Replace your edits with the original CV? Save a version first if you want to keep them.")) {
      setSource(CV_TEMPLATE);
      log("info", "Reset to the original CV.");
    }
  }, [log, source]);

  const toggleAuto = useCallback(() => {
    const next = !autoRender;
    setAutoRender(next);
    log("info", `Auto-render ${next ? "on" : "off"}.`);
  }, [autoRender, log]);

  const toggleFocus = useCallback(() => {
    const focused = !showExplorer && !showTerminal;
    setShowExplorer(focused);
    setShowTerminal(focused);
  }, [showExplorer, showTerminal]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.();
  }, []);

  const goToLine = useCallback((line: number) => {
    const editor = editorRef.current;
    if (!editor) return;
    setMobileTab("editor");
    editor.revealLineInCenter(line);
    editor.setPosition({ lineNumber: line, column: 1 });
    editor.focus();
  }, []);

  const openPalette = useCallback(() => setPaletteOpen(true), []);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    editorRef.current?.focus();
  }, []);

  // Keyboard shortcuts registered once read the latest actions through this ref.
  const actionsRef = useRef({ render, saveVersion, openPalette });
  useEffect(() => {
    actionsRef.current = { render, saveVersion, openPalette };
  }, [render, saveVersion, openPalette]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || !(e.metaKey || e.ctrlKey)) return;
      const key = e.key.toLowerCase();
      if ((key === "p" && e.shiftKey) || (key === "k" && !e.shiftKey)) {
        e.preventDefault();
        actionsRef.current.openPalette();
      } else if (key === "s" && !e.shiftKey) {
        e.preventDefault();
        actionsRef.current.saveVersion();
      } else if (key === "enter") {
        e.preventDefault();
        actionsRef.current.render();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const commands: Command[] = useMemo(
    () => [
      { id: "render", label: "Render now", shortcut: `${mod}Enter`, run: render },
      { id: "auto", label: autoRender ? "Turn auto-render off" : "Turn auto-render on", run: toggleAuto },
      { id: "save", label: "Save version", shortcut: `${mod}S`, run: saveVersion },
      { id: "download-tex", label: "Download .tex", run: downloadTex },
      { id: "download-pdf", label: "Download PDF", run: downloadPdf },
      { id: "open-pdf", label: "Open PDF in a new tab", run: openPdf },
      { id: "copy", label: "Copy source", run: copySource },
      { id: "reset", label: "Reset to original", run: resetToOriginal },
      { id: "explorer", label: "Toggle explorer", run: () => setShowExplorer((v) => !v) },
      { id: "terminal", label: "Toggle terminal", run: () => setShowTerminal((v) => !v) },
      { id: "focus", label: "Toggle focus mode", run: toggleFocus },
      { id: "fullscreen", label: "Toggle fullscreen", run: toggleFullscreen },
      { id: "clear", label: "Clear terminal", run: () => setLogs([]) },
      { id: "delete-versions", label: "Delete all saved versions", run: clearVersions },
    ],
    [
      mod,
      render,
      autoRender,
      toggleAuto,
      saveVersion,
      downloadTex,
      downloadPdf,
      openPdf,
      copySource,
      resetToOriginal,
      toggleFocus,
      toggleFullscreen,
      clearVersions,
    ]
  );

  // ---------- Editor ----------
  const beforeMount = (monaco: MonacoApi) => registerLatex(monaco);

  const onMount = (editor: CodeEditor, monaco: MonacoApi) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    editor.onDidChangeCursorPosition((e) =>
      setCursor({ line: e.position.lineNumber, col: e.position.column })
    );
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => actionsRef.current.saveVersion());
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => actionsRef.current.render());
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyP, () =>
      actionsRef.current.openPalette()
    );
    // The editor is disposed whenever the route is hidden; drop the stale refs.
    return () => {
      if (editorRef.current === editor) editorRef.current = null;
      if (monacoRef.current === monaco) monacoRef.current = null;
    };
  };

  // ---------- Resizable split ----------
  const onSplitterDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const container = splitRef.current;
    if (!container) return;
    e.preventDefault();
    const rect = container.getBoundingClientRect();
    let latest = split;
    const onMove = (ev: PointerEvent) => {
      latest = Math.min(75, Math.max(25, ((ev.clientX - rect.left) / rect.width) * 100));
      setSplit(latest);
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      document.body.classList.remove("pg-dragging");
      writeStorage(STORAGE.split, latest);
    };
    document.body.classList.add("pg-dragging");
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const onSplitterKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = Math.min(75, Math.max(25, split + (e.key === "ArrowLeft" ? -5 : 5)));
    setSplit(next);
    writeStorage(STORAGE.split, next);
  };

  const statusLabel =
    status === "compiling"
      ? "Compiling…"
      : status === "ready" && pdf
        ? `Ready · ${(pdf.ms / 1000).toFixed(1)}s · ${pdf.compiler}${pdf.cached ? " (cached)" : ""}`
        : status === "error"
          ? "Error"
          : "Idle";

  return (
    <div
      className="pg"
      ref={rootRef}
      data-explorer={showExplorer}
      data-terminal={showTerminal}
      data-tab={mobileTab}
    >
      {/* Title bar */}
      <div className="pg-titlebar">
        <div className="pg-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="pg-title">CV LaTeX Playground</div>
        <div className="pg-toolbar">
          <button
            type="button"
            className="pg-btn"
            onClick={() => setShowExplorer((v) => !v)}
            aria-pressed={showExplorer}
            title="Explorer"
          >
            Explorer
          </button>
          <button
            type="button"
            className="pg-btn"
            onClick={() => setShowTerminal((v) => !v)}
            aria-pressed={showTerminal}
            title="Terminal"
          >
            Terminal
          </button>
          <button type="button" className="pg-btn" onClick={saveVersion} title={`Save version (${mod}S)`}>
            Save
          </button>
          <button type="button" className="pg-btn" onClick={downloadTex} title="Download .tex">
            .tex
          </button>
          <button
            type="button"
            className="pg-btn"
            onClick={downloadPdf}
            disabled={!pdf}
            title="Download PDF"
          >
            PDF
          </button>
          <button type="button" className="pg-btn" onClick={toggleFullscreen} title="Toggle fullscreen">
            Fullscreen
          </button>
          <button
            type="button"
            className="pg-btn pg-btn--primary"
            onClick={render}
            disabled={status === "compiling"}
            title={`Render preview (${mod}Enter)`}
          >
            {status === "compiling" ? "Rendering…" : "Render"}
          </button>
        </div>
      </div>

      <div className="pg-body">
        {showExplorer && (
          <aside className="pg-explorer" aria-label="Explorer">
            <div className="pg-panel-title">Explorer</div>
            <div className="pg-section-label">Files</div>
            <button type="button" className="pg-file is-active" onClick={() => editorRef.current?.focus()}>
              <span className="pg-file-badge">TEX</span>
              <span className="pg-file-name">{CV_FILE_NAME}</span>
              {isDirty && <span className="pg-dirty" title="Changes not rendered yet" />}
            </button>

            <div className="pg-section-label">
              <span>Saved versions</span>
              {versions.length > 0 && (
                <button type="button" className="pg-link" onClick={clearVersions}>
                  Clear
                </button>
              )}
            </div>
            {versions.length === 0 ? (
              <p className="pg-empty">Press {mod}S to save a version</p>
            ) : (
              <ul className="pg-versions">
                {versions.map((v) => (
                  <li key={v.id}>
                    <button
                      type="button"
                      className="pg-version"
                      onClick={() => restoreVersion(v)}
                      title="Restore this version"
                    >
                      {v.savedAt}
                    </button>
                    <button
                      type="button"
                      className="pg-icon-x"
                      onClick={() => deleteVersion(v.id)}
                      aria-label={`Delete version from ${v.savedAt}`}
                      title="Delete version"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="pg-section-label">Actions</div>
            <button type="button" className="pg-file" onClick={resetToOriginal}>
              Reset to original
            </button>
            <button type="button" className="pg-file" onClick={copySource}>
              Copy source
            </button>
          </aside>
        )}

        <div className="pg-main">
          <div className="pg-mobile-tabs" role="tablist" aria-label="Panels">
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "editor"}
              onClick={() => setMobileTab("editor")}
            >
              Editor
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "preview"}
              onClick={() => setMobileTab("preview")}
            >
              Preview
            </button>
          </div>

          <div className="pg-split" ref={splitRef} style={{ "--split": `${split}%` } as CSSProperties}>
            <section className="pg-editor" aria-label="LaTeX editor">
              <div className="pg-tab">
                <span className="pg-tab-name">{CV_FILE_NAME}</span>
                {isDirty && <span className="pg-dirty" title="Changes not rendered yet" />}
              </div>
              <div className="pg-editor-host">
                <MonacoEditor
                  language="latex"
                  value={source}
                  theme={editorTheme}
                  beforeMount={beforeMount}
                  onMount={onMount}
                  onChange={setSource}
                  loading={<div className="pg-placeholder">Loading editor…</div>}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 13.5,
                    lineHeight: 21,
                    wordWrap: "on",
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                    smoothScrolling: true,
                    padding: { top: 12, bottom: 12 },
                    fontFamily: "'JetBrains Mono', 'SFMono-Regular', Menlo, Consolas, monospace",
                  }}
                />
              </div>
            </section>

            <div
              className="pg-splitter"
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize editor and preview"
              aria-valuemin={25}
              aria-valuemax={75}
              aria-valuenow={Math.round(split)}
              tabIndex={0}
              onPointerDown={onSplitterDown}
              onKeyDown={onSplitterKey}
            />

            <section className="pg-preview" aria-label="PDF preview">
              <div className="pg-tab">
                <span className="pg-tab-name">Preview</span>
                <span className="pg-tab-meta">{statusLabel}</span>
                <button type="button" className="pg-link" onClick={openPdf} disabled={!pdf}>
                  Open in new tab
                </button>
              </div>
              <div className="pg-preview-host">
                {pdf ? (
                  <iframe key={pdf.url} title="CV PDF preview" src={`${pdf.url}#view=FitH&toolbar=1`} />
                ) : (
                  <div className="pg-placeholder">
                    {status === "compiling"
                      ? "Rendering preview…"
                      : status === "error"
                        ? "No output yet. Check the terminal for errors."
                        : "No output yet."}
                  </div>
                )}
                {status === "compiling" && pdf && <div className="pg-overlay">Rendering preview…</div>}
              </div>
            </section>
          </div>

          {showTerminal && (
            <section className="pg-terminal" aria-label="Terminal">
              <div className="pg-panel-title">
                <span>Terminal</span>
                <button type="button" className="pg-link" onClick={() => setLogs([])}>
                  Clear
                </button>
              </div>
              <ol className="pg-logs" ref={logsRef} aria-live="polite">
                {logs.map((entry) => (
                  <li key={entry.id} data-level={entry.level}>
                    <time>{entry.time}</time>
                    {entry.line ? (
                      <button type="button" className="pg-log-link" onClick={() => goToLine(entry.line!)}>
                        {entry.text}
                      </button>
                    ) : (
                      <span>{entry.text}</span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>

      <footer className="pg-statusbar">
        <span className="pg-status" data-status={status}>
          <span className="pg-status-dot" aria-hidden="true" />
          {statusLabel}
        </span>
        <button type="button" className="pg-status-btn" onClick={toggleAuto} aria-pressed={autoRender}>
          Auto-render {autoRender ? "on" : "off"}
        </button>
        {isDirty && <span className="pg-status-warn">Changes not rendered yet</span>}
        <span className="pg-spacer" />
        <span>
          Ln {cursor.line}, Col {cursor.col}
        </span>
        <span>UTF-8</span>
        <span>LaTeX</span>
        <button type="button" className="pg-status-btn" onClick={openPalette}>
          {isMac ? "⌘⇧P" : "Ctrl+Shift+P"} Commands
        </button>
      </footer>

      {paletteOpen && <CommandPalette commands={commands} onClose={closePalette} />}
    </div>
  );
}
