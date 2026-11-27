"use client";

import type { RefObject } from "react";

interface RichTextEditorProps {
  editorRef: RefObject<HTMLDivElement | null>;
  initialHtml: string;
  error?: string;
  onContentChange?: () => void;
}

const toolbarItems = [
  { command: "bold", icon: "fa-solid fa-bold", label: "Bold" },
  { command: "italic", icon: "fa-solid fa-italic", label: "Italic" },
  { command: "underline", icon: "fa-solid fa-underline", label: "Underline" },
  {
    command: "insertUnorderedList",
    icon: "fa-solid fa-list-ul",
    label: "Bulleted list",
  },
  {
    command: "insertOrderedList",
    icon: "fa-solid fa-list-ol",
    label: "Numbered list",
  },
  {
    command: "justifyLeft",
    icon: "fa-solid fa-align-left",
    label: "Align left",
  },
  {
    command: "justifyCenter",
    icon: "fa-solid fa-align-center",
    label: "Align center",
  },
  { command: "createLink", icon: "fa-solid fa-link", label: "Insert link" },
  { command: "undo", icon: "fa-solid fa-rotate-left", label: "Undo" },
  { command: "redo", icon: "fa-solid fa-rotate-right", label: "Redo" },
];

export default function RichTextEditor({
  editorRef,
  initialHtml,
  error,
  onContentChange,
}: RichTextEditorProps) {
  const runCommand = (command: string) => {
    editorRef.current?.focus();

    if (command === "createLink") {
      const url = window.prompt("Enter the link URL");

      if (!url) return;

      document.execCommand(command, false, url);
      return;
    }

    document.execCommand(command, false);
  };

  return (
    <div>
      <label className="mb-3 block text-sm font-semibold text-[#334155]">
        Content <span className="text-red-500">*</span>
      </label>

      <div className="flex flex-wrap items-center border border-[#E2E5EC] bg-[#F8FAFC] p-2">
        {toolbarItems.map((item, index) => (
          <button
            key={item.command}
            type="button"
            aria-label={item.label}
            title={item.label}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand(item.command)}
            className={`${
              index === toolbarItems.length - 1 ? "rounded" : "mr-1 rounded"
            } px-3 py-2 text-[#475569] hover:bg-indigo-100`}>
            <i className={item.icon}></i>
          </button>
        ))}
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={onContentChange}
        data-placeholder="Start writing your content here..."
        className={`content-editor min-h-[450px] rounded-b-lg border border-t-0 p-5 text-sm leading-7 text-[#334155] outline-none focus:border-[#4338CA] ${
          error ? "border-red-400" : "border-[#E2E5EC]"
        }`}
        dangerouslySetInnerHTML={{ __html: initialHtml }}
      />

      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}
