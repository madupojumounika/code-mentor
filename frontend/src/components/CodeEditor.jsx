import React, { useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { cpp } from "@codemirror/lang-cpp";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView, Decoration } from "@codemirror/view";
import { StateField } from "@codemirror/state";
import { useTheme } from "../context/ThemeContext";

const warmLightTheme = EditorView.theme(
  {
    "&": {
      backgroundColor: "#FDFBF7",
      color: "#1C1917",
      fontSize: "14px",
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
    },
    ".cm-content": {
      caretColor: "#EA580C",
    },
    ".cm-gutters": {
      backgroundColor: "#F3EAD8",
      color: "#78716C",
      borderRight: "1px solid #E6D7C3",
    },
    ".cm-activeLine": {
      backgroundColor: "rgba(234, 88, 12, 0.06)",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "#EDE0CA",
      color: "#C2410C",
    },
    "&.cm-focused .cm-selectionBackground, ::selection": {
      backgroundColor: "rgba(234, 88, 12, 0.18)",
    },
  },
  { dark: false }
);

const CodeEditor = ({
  code,
  setCode,
  language,
  height = "460px",
  readOnly = false,
  highlightLine = null,
}) => {
  const { theme } = useTheme();

  const langExtension = {
    javascript: javascript(),
    python: python(),
    java: java(),
    cpp: cpp(),
  };

  const errorLineField = useMemo(() => {
    return StateField.define({
      create() {
        return Decoration.none;
      },
      update(_, tr) {
        if (!highlightLine) return Decoration.none;

        try {
          const line = tr.state.doc.line(highlightLine);
          return Decoration.set([
            Decoration.line({
              attributes: {
                style: "background-color: rgba(220, 38, 38, 0.22);",
              },
            }).range(line.from),
          ]);
        } catch {
          return Decoration.none;
        }
      },
      provide: (f) => EditorView.decorations.from(f),
    });
  }, [highlightLine]);

  const extensions = [
    langExtension[language] || javascript(),
    EditorView.lineWrapping,
    EditorView.editable.of(!readOnly),
    errorLineField,
  ];

  return (
    <div className="border border-cream-300 dark:border-obsidian-700 rounded-xl overflow-hidden shadow-sm">
      <CodeMirror
        value={code}
        height={height}
        theme={theme === "dark" ? oneDark : warmLightTheme}
        extensions={extensions}
        onChange={(value) => setCode && setCode(value)}
      />
    </div>
  );
};

export default CodeEditor;
