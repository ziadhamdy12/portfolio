import type { Monaco } from "@monaco-editor/react";

// Monaco ships no LaTeX mode, so this registers a small Monarch tokenizer
// plus light and dark themes that match the site palette.

let registered = false;

export function registerLatex(monaco: Monaco) {
  if (registered) return;
  registered = true;

  monaco.languages.register({ id: "latex", extensions: [".tex"], aliases: ["LaTeX", "latex"] });

  monaco.languages.setLanguageConfiguration("latex", {
    comments: { lineComment: "%" },
    brackets: [
      ["{", "}"],
      ["[", "]"],
      ["(", ")"],
    ],
    autoClosingPairs: [
      { open: "{", close: "}" },
      { open: "[", close: "]" },
      { open: "(", close: ")" },
      { open: "$", close: "$" },
    ],
    surroundingPairs: [
      { open: "{", close: "}" },
      { open: "[", close: "]" },
      { open: "$", close: "$" },
    ],
  });

  monaco.languages.setMonarchTokensProvider("latex", {
    tokenizer: {
      root: [
        [/%.*$/, "comment"],
        [/\\(begin|end)(?=\s*\{)/, "keyword.env"],
        [/\\(section|subsection|subsubsection|paragraph|chapter|part)\*?/, "keyword.section"],
        [/\\(documentclass|usepackage|newcommand|renewcommand|definecolor|input|include)\b/, "keyword.preamble"],
        [/\\[a-zA-Z@]+\*?/, "keyword"],
        [/\\[^a-zA-Z]/, "keyword.escape"],
        [/\$\$/, { token: "string.math", next: "@displayMath" }],
        [/\$/, { token: "string.math", next: "@inlineMath" }],
        [/[{}]/, "delimiter.curly"],
        [/[[\]]/, "delimiter.square"],
        [/&/, "delimiter"],
        [/\d+(\.\d+)?(pt|cm|mm|em|ex|in)?/, "number"],
      ],
      inlineMath: [
        [/\\\$/, "string.math"],
        [/\$/, { token: "string.math", next: "@pop" }],
        [/[^$\\]+/, "string.math"],
        [/\\[a-zA-Z]+/, "string.math"],
        [/./, "string.math"],
      ],
      displayMath: [
        [/\$\$/, { token: "string.math", next: "@pop" }],
        [/[^$]+/, "string.math"],
        [/./, "string.math"],
      ],
    },
  });

  monaco.editor.defineTheme("portfolio-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "6B8792", fontStyle: "italic" },
      { token: "keyword", foreground: "2FB3A8" },
      { token: "keyword.env", foreground: "F6C33E", fontStyle: "bold" },
      { token: "keyword.section", foreground: "F4714F", fontStyle: "bold" },
      { token: "keyword.preamble", foreground: "C792EA" },
      { token: "keyword.escape", foreground: "89DDFF" },
      { token: "string.math", foreground: "F6C33E" },
      { token: "delimiter.curly", foreground: "A7B8BF" },
      { token: "number", foreground: "F78C6C" },
    ],
    colors: {
      "editor.background": "#02090C",
      "editor.lineHighlightBackground": "#061318",
      "editorLineNumber.foreground": "#34505B",
      "editorLineNumber.activeForeground": "#A7B8BF",
      "editorCursor.foreground": "#F6C33E",
      "editor.selectionBackground": "#23968D55",
      "editorIndentGuide.background1": "#13262E",
      "editorWidget.background": "#061318",
      "scrollbarSlider.background": "#16303A99",
      "scrollbarSlider.hoverBackground": "#23968D99",
      "scrollbarSlider.activeBackground": "#23968DCC",
    },
  });

  monaco.editor.defineTheme("portfolio-light", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "comment", foreground: "7C8B91", fontStyle: "italic" },
      { token: "keyword", foreground: "18766F" },
      { token: "keyword.env", foreground: "B7791F", fontStyle: "bold" },
      { token: "keyword.section", foreground: "D9480F", fontStyle: "bold" },
      { token: "keyword.preamble", foreground: "7B3FC4" },
      { token: "keyword.escape", foreground: "0B6E99" },
      { token: "string.math", foreground: "B7791F" },
      { token: "delimiter.curly", foreground: "5C6B72" },
      { token: "number", foreground: "C2410C" },
    ],
    colors: {
      "editor.background": "#FFFFFF",
      "editor.lineHighlightBackground": "#F3F6F4",
      "editorLineNumber.foreground": "#A9B5B9",
      "editorLineNumber.activeForeground": "#092B38",
      "editorCursor.foreground": "#18766F",
      "editor.selectionBackground": "#18766F33",
    },
  });
}

export type LatexError = { message: string; line?: number };

// Pulls "! message" errors and their "l.<n>" line numbers out of a LaTeX log.
export function parseLatexErrors(log: string): LatexError[] {
  const lines = log.split(/\r?\n/);
  const errors: LatexError[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.startsWith("! ")) continue;
    const message = line.slice(2).trim();
    if (/^Emergency stop|^==> Fatal error/.test(message)) continue;
    let lineNo: number | undefined;
    for (let j = i + 1; j < Math.min(i + 12, lines.length); j++) {
      const match = /^l\.(\d+)/.exec(lines[j]);
      if (match) {
        lineNo = Number(match[1]);
        break;
      }
    }
    errors.push({ message, line: lineNo });
  }
  return errors;
}
