"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";
import {
  createContentDefaultEditorHtml,
  createContentDefaultValues,
} from "@/data/admin/createContent";
import {
  formatContentDate,
  slugifyContentTitle,
  todayIsoDate,
} from "@/data/admin/contentManagement";
import useContentLibrary from "@/hooks/useContentLibrary";
import { useAppDispatch } from "@/services/helpers/redux";
import { createArticle } from "@/store/slices/content.slice";
import type {
  CreateContentErrorField,
  CreateContentErrors,
  CreateContentFormValues,
  CreateContentProgressState,
} from "@/type/type/createContent.type";
import type {
  ContentCategory,
  ContentFormInput,
  ContentStatus,
  ContentType,
} from "@/type/type/contentManagement.type";
import CreateContentActionBar from "./CreateContentActionBar";
import CreateContentBottomBar from "./CreateContentBottomBar";
import CreateContentEditor from "./CreateContentEditor";
import CreateContentPreviewModal from "./CreateContentPreviewModal";
import CreateContentSettings from "./CreateContentSettings";

export default function CreateContentPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { createRecord, updateRecord } = useContentLibrary();
  const editorRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<CreateContentFormValues>({
    ...createContentDefaultValues,
  });
  const [errors, setErrors] = useState<CreateContentErrors>({});
  const [progressState, setProgressState] =
    useState<CreateContentProgressState>("inProgress");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewHtml, setPreviewHtml] = useState("");
  const [savedRecordId, setSavedRecordId] = useState<number | null>(null);

  const updateValues = (patch: Partial<CreateContentFormValues>) => {
    setValues((previous) => {
      const next = { ...previous, ...patch };

      if (patch.status !== undefined) {
        next.scheduledPublishing = patch.status === "Scheduled";
      }

      if (patch.scheduledPublishing === true) {
        next.status = "Scheduled";
      } else if (
        patch.scheduledPublishing === false &&
        next.status === "Scheduled"
      ) {
        next.status = "Draft";
      }

      return next;
    });

    setErrors((previous) => {
      const next = { ...previous };
      const clearableFields: CreateContentErrorField[] = [
        "title",
        "type",
        "category",
        "author",
        "publishDate",
        "publishTime",
      ];

      clearableFields.forEach((field) => {
        if (field in patch) {
          delete next[field];
        }
      });

      return next;
    });
  };

  const clearContentError = () => {
    setErrors((previous) => {
      if (!previous.content) return previous;

      const next = { ...previous };
      delete next.content;
      return next;
    });
  };

  const validateDraft = (): boolean => {
    const nextErrors: CreateContentErrors = {};

    if (!values.title.trim()) {
      nextErrors.title = "Title is required.";
    }

    if (!values.type) {
      nextErrors.type = "Content type is required.";
    }

    if (!values.category) {
      nextErrors.category = "Category is required.";
    }

    if (!values.author) {
      nextErrors.author = "Author is required.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Complete the required fields before saving a draft.");
      return false;
    }

    return true;
  };

  const validateRequired = (requireScheduleDetails: boolean): boolean => {
    const nextErrors: CreateContentErrors = {};

    if (!values.title.trim()) {
      nextErrors.title = "Title is required.";
    }

    if (!values.type) {
      nextErrors.type = "Content type is required.";
    }

    if (!values.category) {
      nextErrors.category = "Category is required.";
    }

    if (!values.author) {
      nextErrors.author = "Author is required.";
    }

    if (!editorRef.current?.innerText.trim()) {
      nextErrors.content = "Content is required.";
    }

    if (requireScheduleDetails) {
      if (!values.publishDate) {
        nextErrors.publishDate =
          "Publish date is required for scheduled content.";
      }

      if (!values.publishTime) {
        nextErrors.publishTime =
          "Publish time is required for scheduled content.";
      }
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.title) {
        document.getElementById("contentTitle")?.focus();
      } else if (nextErrors.content) {
        editorRef.current?.focus();
      }

      toast.error("Please complete the required fields.");
      return false;
    }

    return true;
  };

  const saveRecord = (status: ContentStatus): void => {
    const editor = editorRef.current;
    const publishDate =
      status === "Scheduled"
        ? values.publishDate
        : status === "Published"
          ? values.publishDate || todayIsoDate()
          : "";

    const input: ContentFormInput = {
      title: values.title.trim(),
      subtitle: values.description.trim(),
      type: values.type as ContentType,
      category: values.category as ContentCategory,
      author: values.author,
      status,
      publishDate,
      content: editor?.innerText.trim() ?? "",
      contentHtml: editor?.innerHTML ?? "",
      slug: values.slug.trim() || slugifyContentTitle(values.title),
      tags: values.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      coverImage: values.coverImage,
      publishTime: values.publishTime,
      scheduledPublishing: status === "Scheduled",
      featured: values.featured,
      displayOnWebsite: values.displayOnWebsite,
      seoTitle: values.seoTitle.trim(),
      metaDescription: values.metaDescription.trim(),
      focusKeyword: values.focusKeyword.trim(),
    };

    if (savedRecordId === null) {
      const nextId = createRecord(input);
      setSavedRecordId(nextId);
      return;
    }

    updateRecord(savedRecordId, input);
  };

  const handleSaveDraft = async () => {
    if (!validateDraft()) return;

    saveRecord("Draft");
    setValues((previous) => ({
      ...previous,
      status: "Draft",
      scheduledPublishing: false,
    }));
    setProgressState("draft");
    try {
      await dispatch(
        createArticle({
          title: values.title.trim(),
          content: editorRef.current?.innerText.trim() || values.description.trim() || values.title.trim(),
          meta_title: values.seoTitle.trim() || values.title.trim(),
          meta_description: values.metaDescription.trim() || values.description.trim(),
          status: "DRAFT",
          ...(values.slug.trim() ? { slug: values.slug.trim() } : {}),
        }),
      ).unwrap();
      toast.success("Draft saved to server");
    } catch {
      toast.success("Draft saved locally");
    }
  };

  const handlePublish = async () => {
    if (!validateRequired(false)) return;

    saveRecord("Published");
    setValues((previous) => ({
      ...previous,
      status: "Published",
      scheduledPublishing: false,
      publishDate: previous.publishDate || todayIsoDate(),
    }));
    setProgressState("published");
    try {
      await dispatch(
        createArticle({
          title: values.title.trim(),
          content: editorRef.current?.innerText.trim() ?? "",
          meta_title: values.seoTitle.trim() || values.title.trim(),
          meta_description: values.metaDescription.trim() || values.description.trim(),
          status: "PUBLISHED",
          ...(values.slug.trim() ? { slug: values.slug.trim() } : {}),
        }),
      ).unwrap();
      toast.success("Article published successfully");
      router.push("/admin/articles");
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to publish article");
    }
  };

  const handleSchedule = () => {
    if (!validateRequired(true)) return;

    saveRecord("Scheduled");
    setValues((previous) => ({
      ...previous,
      status: "Scheduled",
      scheduledPublishing: true,
    }));
    setProgressState("scheduled");
    toast.success(
      `Content scheduled for ${formatContentDate(values.publishDate)} at ${values.publishTime}`,
    );
  };

  const handlePreview = () => {
    setPreviewHtml(editorRef.current?.innerHTML ?? "");
    setPreviewOpen(true);
  };

  const handleGenerateSlug = () => {
    if (!values.title.trim()) {
      toast.error("Add a title first to generate a slug.");
      return;
    }

    updateValues({ slug: slugifyContentTitle(values.title) });
  };

  const statusText =
    progressState === "draft"
      ? "Draft saved"
      : progressState === "scheduled"
        ? `Scheduled for ${formatContentDate(values.publishDate)}${
            values.publishTime ? ` at ${values.publishTime}` : ""
          }`
        : progressState === "published"
          ? "Content published"
          : "Content in progress";

  const statusTone =
    progressState === "draft"
      ? "text-slate-400"
      : progressState === "scheduled"
        ? "text-blue-500"
        : progressState === "published"
          ? "text-emerald-500"
          : "text-amber-500";

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center text-xs text-[#64748B]">
        <Link href="/admin/dashboard" className="hover:text-[#4338CA]">
          Home
        </Link>

        <i className="fa-solid fa-chevron-right mx-2 text-[9px]"></i>

        <Link href="/admin/articles" className="hover:text-[#4338CA]">
          Content Management
        </Link>

        <i className="fa-solid fa-chevron-right mx-2 text-[9px]"></i>

        <span className="font-semibold text-[#4338CA]">Create Content</span>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">
            Create New Content
          </h1>

          <p className="mt-2 text-sm text-[#64748B]">
            Create, edit and publish content for your platform.
          </p>
        </div>

        <Link
          href="/admin/articles"
          className="mt-3 text-xs font-semibold text-[#64748B] hover:text-[#4338CA]">
          <i className="fa-solid fa-arrow-left mr-2"></i>
          Back to Content Management
        </Link>
      </div>

      <CreateContentActionBar
        statusText={statusText}
        statusTone={statusTone}
        onSaveDraft={handleSaveDraft}
        onPreview={handlePreview}
        onSchedule={handleSchedule}
        onPublish={handlePublish}
      />

      <form onSubmit={(event) => event.preventDefault()} noValidate>
        <div className="flex flex-col lg:flex-row">
          <CreateContentEditor
            title={values.title}
            slug={values.slug}
            description={values.description}
            errors={errors}
            editorRef={editorRef}
            initialEditorHtml={createContentDefaultEditorHtml}
            onTitleChange={(value) => updateValues({ title: value })}
            onSlugChange={(value) => updateValues({ slug: value })}
            onGenerateSlug={handleGenerateSlug}
            onDescriptionChange={(value) =>
              updateValues({ description: value })
            }
            onContentChange={clearContentError}
          />

          <CreateContentSettings
            values={values}
            errors={errors}
            onChange={updateValues}
          />
        </div>
      </form>

      <CreateContentBottomBar
        onSaveDraft={handleSaveDraft}
        onPublish={handlePublish}
      />

      {previewOpen && (
        <CreateContentPreviewModal
          title={values.title}
          description={values.description}
          coverImage=""
          contentHtml={previewHtml}
          type={values.type}
          category={values.category}
          author={values.author}
          onClose={() => setPreviewOpen(false)}
        />
      )}
    </>
  );
}
