"use client";

import Image from "next/image";
import { useMemo } from "react";
import type {
  ContentCategory,
  ContentType,
} from "@/type/type/contentManagement.type";
import ContentModalShell from "./ContentModalShell";

interface CreateContentPreviewModalProps {
  title: string;
  description: string;
  coverImage: string;
  contentHtml: string;
  type: ContentType | "";
  category: ContentCategory | "";
  author: string;
  onClose: () => void;
}

function sanitizePreviewHtml(html: string): string {
  if (typeof window === "undefined") return "";

  const documentNode = new DOMParser().parseFromString(html, "text/html");

  documentNode
    .querySelectorAll("script, style, iframe, object, embed, link, meta")
    .forEach((node) => node.remove());

  documentNode.querySelectorAll("*").forEach((element) => {
    Array.from(element.attributes).forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();

      if (name.startsWith("on") || value.startsWith("javascript:")) {
        element.removeAttribute(attribute.name);
      }
    });
  });

  return documentNode.body.innerHTML;
}

export default function CreateContentPreviewModal({
  title,
  description,
  coverImage,
  contentHtml,
  type,
  category,
  author,
  onClose,
}: CreateContentPreviewModalProps) {
  const sanitizedHtml = useMemo(
    () => sanitizePreviewHtml(contentHtml),
    [contentHtml],
  );

  return (
    <ContentModalShell
      labelledBy="create-content-preview-title"
      onClose={onClose}
      maxWidthClass="max-w-3xl">
      <div className="max-h-[calc(100vh-2rem)] overflow-y-auto p-5 sm:p-6">
        <div className="mb-5 border-b border-slate-100 pb-4 pr-10">
          <h2
            id="create-content-preview-title"
            className="text-lg font-bold text-[#111827]">
            Content Preview
          </h2>

          <p className="mt-1 text-xs text-[#64748B]">
            Review how this content will appear before publishing.
          </p>
        </div>

        {coverImage && (
          <Image
            src={coverImage}
            alt="Content cover preview"
            width={1200}
            height={630}
            unoptimized
            className="mb-5 h-52 w-full rounded-xl object-cover"
          />
        )}

        <h1 className="text-2xl font-bold text-[#111827]">
          {title || "Untitled content"}
        </h1>

        {description && (
          <p className="mt-2 text-sm leading-6 text-[#64748B]">
            {description}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {type && (
            <span className="inline-flex items-center rounded-full border border-[#E2E5EC] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4338CA]">
              {type}
            </span>
          )}

          {category && (
            <span className="inline-flex items-center rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-semibold text-[#64748B]">
              {category}
            </span>
          )}

          {author && (
            <span className="inline-flex items-center rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-semibold text-[#64748B]">
              By {author}
            </span>
          )}
        </div>

        <div className="mt-5 border-t border-[#E2E5EC] pt-5">
          {sanitizedHtml ? (
            <div
              className="content-preview text-sm leading-7 text-[#334155]"
              dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
            />
          ) : (
            <p className="rounded-xl bg-[#F7F8FC] px-4 py-3 text-sm text-[#64748B]">
              No content has been added yet.
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#4338CA] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3]">
            Back to Editor
          </button>
        </div>
      </div>
    </ContentModalShell>
  );
}
