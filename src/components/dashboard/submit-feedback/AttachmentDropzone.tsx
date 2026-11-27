"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";

interface AttachmentDropzoneProps {
  file: File | null;
  error?: string;
  onChange: (file: File | null) => void;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const allowedExtensions = ["png", "jpg", "jpeg", "pdf", "docx"];

const getFileIcon = (name: string) => {
  const extension = name.split(".").pop()?.toLowerCase();

  if (extension === "pdf") return "fa-regular fa-file-pdf";
  if (extension === "docx") return "fa-regular fa-file-word";
  return "fa-regular fa-file-image";
};

const formatFileSize = (size: number) => {
  if (size < 1024 * 1024) {
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

export default function AttachmentDropzone({
  file,
  error,
  onChange,
}: AttachmentDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState("");

  const acceptFile = (selected: File | undefined) => {
    if (!selected) return;

    const extension = selected.name.split(".").pop()?.toLowerCase() ?? "";

    if (!allowedExtensions.includes(extension)) {
      setFileError(
        "Unsupported file type. Please upload a PNG, JPG, PDF or DOCX file.",
      );
      return;
    }

    if (selected.size > MAX_FILE_SIZE) {
      setFileError("File is too large. Maximum size is 10MB.");
      return;
    }

    setFileError("");
    onChange(selected);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    acceptFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    acceptFile(event.dataTransfer.files[0]);
  };

  const handleRemove = () => {
    setFileError("");
    onChange(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const message = fileError || error;

  return (
    <div>
      <p className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
        Attachment
      </p>

      <div
        id="dropzoneBox"
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`rounded-2xl border-2 border-dashed p-6 text-center transition ${
          dragging
            ? "border-indigo-500 bg-indigo-50"
            : "border-slate-300 bg-slate-50"
        }`}>
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg text-indigo-600 shadow-sm">
          <i className="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i>
        </span>

        <p className="mt-3 text-sm font-semibold text-slate-700">
          Drag and drop your file here
        </p>
        <p className="mt-1 text-xs text-slate-500">or</p>

        <button
          type="button"
          id="browseFilesBtn"
          onClick={() => inputRef.current?.click()}
          className="mt-2 inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600">
          Browse Files
        </button>

        <p className="mt-3 text-[11px] text-slate-400">
          PNG, JPG, PDF or DOCX up to 10MB
        </p>

        <input
          ref={inputRef}
          type="file"
          id="attachmentInput"
          accept=".png,.jpg,.jpeg,.pdf,.docx"
          onChange={handleInputChange}
          className="sr-only"
        />
      </div>

      {message && (
        <p className="mt-2 text-xs font-medium text-rose-600">{message}</p>
      )}

      {file && (
        <div
          id="attachedFilePill"
          className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <i className={getFileIcon(file.name)} aria-hidden="true"></i>
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {file.name}
              </p>
              <p className="text-[11px] text-slate-400">
                {formatFileSize(file.size)}
              </p>
            </div>
          </div>

          <button
            type="button"
            id="removeFileBtn"
            onClick={handleRemove}
            aria-label={`Remove ${file.name}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600">
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
      )}
    </div>
  );
}
