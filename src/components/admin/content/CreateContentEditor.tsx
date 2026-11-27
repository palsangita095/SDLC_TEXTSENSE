"use client";

import type { RefObject } from "react";
import {
  createContentMaxDescriptionLength,
  createContentMaxTitleLength,
} from "@/data/admin/createContent";
import type { CreateContentErrors } from "@/type/type/createContent.type";
import RichTextEditor from "./RichTextEditor";

interface CreateContentEditorProps {
  title: string;
  slug: string;
  description: string;
  errors: CreateContentErrors;
  editorRef: RefObject<HTMLDivElement | null>;
  initialEditorHtml: string;
  onTitleChange: (value: string) => void;
  onSlugChange: (value: string) => void;
  onGenerateSlug: () => void;
  onDescriptionChange: (value: string) => void;
  onContentChange: () => void;
}

export default function CreateContentEditor({
  title,
  slug,
  description,
  errors,
  editorRef,
  initialEditorHtml,
  onTitleChange,
  onSlugChange,
  onGenerateSlug,
  onDescriptionChange,
  onContentChange,
}: CreateContentEditorProps) {
  return (
    <section className="mb-5 min-w-0 flex-1 rounded-xl border border-[#E2E5EC] bg-white p-4 md:p-6 lg:mr-5">
      <div className="mb-6">
        <label
          htmlFor="contentTitle"
          className="mb-2 block text-sm font-semibold text-[#334155]">
          Title <span className="text-red-500">*</span>
        </label>

        <input
          id="contentTitle"
          type="text"
          maxLength={createContentMaxTitleLength}
          required
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Enter your content title"
          aria-invalid={Boolean(errors.title)}
          className={`w-full rounded-lg border px-4 py-3 text-lg font-semibold text-[#111827] outline-none focus:border-[#4338CA] ${
            errors.title ? "border-red-400" : "border-[#E2E5EC]"
          }`}
        />

        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-[11px] text-red-500">{errors.title}</p>
          <p className="text-right text-[11px] text-[#94A3B8]">
            <span>{title.length}</span>/{createContentMaxTitleLength}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <label
          htmlFor="contentSlug"
          className="mb-2 block text-sm font-semibold text-[#334155]">
          URL Slug
        </label>

        <div className="flex flex-wrap items-center rounded-lg border border-[#E2E5EC]">
          <span className="px-3 py-3 text-xs text-[#94A3B8]">
            textsense.ai/
          </span>

          <input
            id="contentSlug"
            type="text"
            value={slug}
            onChange={(event) => onSlugChange(event.target.value)}
            placeholder="content-url-slug"
            className="min-w-0 flex-1 px-2 py-3 text-xs outline-none"
          />

          <button
            type="button"
            onClick={onGenerateSlug}
            className="cursor-pointer px-3 text-xs font-semibold text-[#4338CA]">
            Generate
          </button>
        </div>
      </div>

      <div className="mb-6">
        <label
          htmlFor="shortDescription"
          className="mb-2 block text-sm font-semibold text-[#334155]">
          Short Description
        </label>

        <textarea
          id="shortDescription"
          rows={3}
          maxLength={createContentMaxDescriptionLength}
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
          placeholder="Write a short description..."
          className="w-full resize-none rounded-lg border border-[#E2E5EC] px-4 py-3 text-sm outline-none focus:border-[#4338CA]"
        />

        <div className="mt-2 text-right text-[11px] text-[#94A3B8]">
          <span>{description.length}</span>/
          {createContentMaxDescriptionLength}
        </div>
      </div>

      <RichTextEditor
        editorRef={editorRef}
        initialHtml={initialEditorHtml}
        error={errors.content}
        onContentChange={onContentChange}
      />
    </section>
  );
}
