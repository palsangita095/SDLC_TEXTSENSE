"use client";

import {
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  contentAuthorOptions,
  contentCategoryOptions,
  contentStatusOptions,
  contentTypeOptions,
  toContentDateInput,
  todayIsoDate,
} from "@/data/admin/contentManagement";
import type {
  ContentFormInput,
  ContentRecord,
  ContentStatus,
} from "@/type/type/contentManagement.type";
import ContentModalShell from "./ContentModalShell";

interface ContentFormModalProps {
  record: ContentRecord | null;
  onClose: () => void;
  onSave: (input: ContentFormInput) => void;
}

type ContentErrorField = "title" | "publishDate";
type ContentErrors = Partial<Record<ContentErrorField, string>>;

const defaultValues: ContentFormInput = {
  title: "",
  subtitle: "",
  type: "Article",
  category: "Getting Started",
  author: "Sarah Johnson",
  status: "Draft",
  publishDate: "",
  content: "",
};

const fieldBaseClasses =
  "w-full rounded-xl border bg-[#F7F8FC] px-3.5 text-sm text-slate-700 outline-none transition";

function fieldBorderClasses(hasError: boolean): string {
  return hasError
    ? "border-red-400 focus:border-red-600 focus:ring-2 focus:ring-red-100"
    : "border-[#E2E5EC] focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100";
}

export default function ContentFormModal({
  record,
  onClose,
  onSave,
}: ContentFormModalProps) {
  const [values, setValues] = useState<ContentFormInput>(() =>
    record
      ? {
          title: record.title,
          subtitle: record.subtitle,
          type: record.type,
          category: record.category,
          author: record.author,
          status: record.status,
          publishDate: toContentDateInput(record.publishDate),
          content: record.content,
        }
      : { ...defaultValues },
  );
  const [errors, setErrors] = useState<ContentErrors>({});

  const fieldId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const titleId = `${fieldId}-content-title`;
  const subtitleId = `${fieldId}-content-subtitle`;
  const typeId = `${fieldId}-content-type`;
  const categoryId = `${fieldId}-content-category`;
  const authorId = `${fieldId}-content-author`;
  const statusId = `${fieldId}-content-status`;
  const publishDateId = `${fieldId}-content-publish-date`;
  const contentId = `${fieldId}-content-body`;
  const titleErrorId = `${fieldId}-content-title-error`;
  const publishDateErrorId = `${fieldId}-content-publish-date-error`;
  const publishDateHelpId = `${fieldId}-content-publish-date-help`;

  const titleRef = useRef<HTMLInputElement>(null);
  const publishDateRef = useRef<HTMLInputElement>(null);

  const updateField = <Key extends keyof ContentFormInput>(
    key: Key,
    value: ContentFormInput[Key],
  ) => {
    setValues((previous) => ({ ...previous, [key]: value }));

    if (key !== "title" && key !== "publishDate") return;

    const field = key as ContentErrorField;

    setErrors((previous) => {
      if (!previous[field]) return previous;

      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const updateStatus = (nextStatus: ContentStatus) => {
    setValues((previous) => {
      const next = { ...previous, status: nextStatus };

      if (nextStatus === "Draft" || nextStatus === "Archived") {
        next.publishDate = "";
      } else if (nextStatus === "Published" && !previous.publishDate) {
        next.publishDate = todayIsoDate();
      }

      return next;
    });

    setErrors((previous) => {
      if (!previous.publishDate) return previous;

      const next = { ...previous };
      delete next.publishDate;
      return next;
    });
  };

  const validate = (): ContentErrors => {
    const nextErrors: ContentErrors = {};

    if (!values.title.trim()) {
      nextErrors.title = "Title is required.";
    }

    if (values.status === "Scheduled" && !values.publishDate) {
      nextErrors.publishDate =
        "Publish date is required for scheduled content.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (nextErrors.title) {
      titleRef.current?.focus();
      return;
    }

    if (nextErrors.publishDate) {
      publishDateRef.current?.focus();
      return;
    }

    onSave(values);
  };

  const publishDateDisabled =
    values.status === "Draft" || values.status === "Archived";

  return (
    <ContentModalShell
      labelledBy="content-form-title"
      onClose={onClose}
      maxWidthClass="max-w-2xl">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-h-[calc(100vh-2rem)] overflow-y-auto p-5 sm:p-6">
        <div className="mb-5 border-b border-slate-100 pb-4 pr-10">
          <h2
            id="content-form-title"
            className="text-lg font-bold text-[#111827]">
            {record ? "Edit Content" : "Create Content"}
          </h2>

          <p className="mt-1 text-xs text-[#64748B]">
            {record
              ? "Update the details and publishing settings for this content."
              : "Add a new article, help guide, FAQ, or announcement to the library."}
          </p>
        </div>

        <div className="mb-4">
          <label
            htmlFor={titleId}
            className="mb-1.5 block text-xs font-semibold text-[#111827]">
            Title *
          </label>

          <input
            ref={titleRef}
            id={titleId}
            type="text"
            value={values.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="e.g. Getting Started with TEXTSENSE"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={titleErrorId}
            className={`${fieldBaseClasses} py-3 ${fieldBorderClasses(
              Boolean(errors.title),
            )}`}
          />

          <p
            id={titleErrorId}
            aria-live="polite"
            className={`mt-1.5 text-xs text-red-500 ${
              errors.title ? "" : "hidden"
            }`}>
            {errors.title}
          </p>
        </div>

        <div className="mb-4">
          <label
            htmlFor={subtitleId}
            className="mb-1.5 block text-xs font-semibold text-[#111827]">
            Subtitle
          </label>

          <input
            id={subtitleId}
            type="text"
            value={values.subtitle}
            onChange={(event) => updateField("subtitle", event.target.value)}
            placeholder="A short summary of this content"
            className={`${fieldBaseClasses} py-3 ${fieldBorderClasses(false)}`}
          />
        </div>

        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor={typeId}
              className="mb-1.5 block text-xs font-semibold text-[#111827]">
              Type
            </label>

            <select
              id={typeId}
              value={values.type}
              onChange={(event) =>
                updateField(
                  "type",
                  event.target.value as ContentFormInput["type"],
                )
              }
              className={`${fieldBaseClasses} py-3 ${fieldBorderClasses(false)}`}>
              {contentTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={categoryId}
              className="mb-1.5 block text-xs font-semibold text-[#111827]">
              Category
            </label>

            <select
              id={categoryId}
              value={values.category}
              onChange={(event) =>
                updateField(
                  "category",
                  event.target.value as ContentFormInput["category"],
                )
              }
              className={`${fieldBaseClasses} py-3 ${fieldBorderClasses(false)}`}>
              {contentCategoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor={authorId}
              className="mb-1.5 block text-xs font-semibold text-[#111827]">
              Author
            </label>

            <select
              id={authorId}
              value={values.author}
              onChange={(event) => updateField("author", event.target.value)}
              className={`${fieldBaseClasses} py-3 ${fieldBorderClasses(false)}`}>
              {contentAuthorOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={statusId}
              className="mb-1.5 block text-xs font-semibold text-[#111827]">
              Status
            </label>

            <select
              id={statusId}
              value={values.status}
              onChange={(event) =>
                updateStatus(event.target.value as ContentStatus)
              }
              className={`${fieldBaseClasses} py-3 ${fieldBorderClasses(false)}`}>
              {contentStatusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label
            htmlFor={publishDateId}
            className="mb-1.5 block text-xs font-semibold text-[#111827]">
            Publish Date
          </label>

          <input
            ref={publishDateRef}
            id={publishDateId}
            type="date"
            value={values.publishDate}
            onChange={(event) =>
              updateField("publishDate", event.target.value)
            }
            disabled={publishDateDisabled}
            aria-invalid={Boolean(errors.publishDate)}
            aria-describedby={
              errors.publishDate ? publishDateErrorId : publishDateHelpId
            }
            className={`${fieldBaseClasses} py-3 disabled:cursor-not-allowed disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] ${fieldBorderClasses(
              Boolean(errors.publishDate),
            )}`}
          />

          <p
            id={publishDateHelpId}
            className={`mt-1.5 text-xs text-[#94A3B8] ${
              errors.publishDate ? "hidden" : ""
            }`}>
            {publishDateDisabled
              ? "Publish date is cleared for drafts and archived content."
              : "Required for scheduled content; optional for published content."}
          </p>

          <p
            id={publishDateErrorId}
            aria-live="polite"
            className={`mt-1.5 text-xs text-red-500 ${
              errors.publishDate ? "" : "hidden"
            }`}>
            {errors.publishDate}
          </p>
        </div>

        <div className="mb-5">
          <label
            htmlFor={contentId}
            className="mb-1.5 block text-xs font-semibold text-[#111827]">
            Content
          </label>

          <textarea
            id={contentId}
            rows={5}
            value={values.content}
            onChange={(event) => updateField("content", event.target.value)}
            placeholder="Write the content body here..."
            className={`${fieldBaseClasses} py-2.5 ${fieldBorderClasses(false)}`}></textarea>
        </div>

        <div className="flex items-center justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="mr-3 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#64748B] transition hover:bg-slate-100">
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center rounded-xl bg-[#4338CA] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3] active:scale-95">
            {record ? "Save Changes" : "Create Content"}
          </button>
        </div>
      </form>
    </ContentModalShell>
  );
}
