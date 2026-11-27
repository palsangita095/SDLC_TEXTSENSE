"use client";

import {
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import CategoryStatusRow from "@/components/admin/category/CategoryStatusRow";
import {
  categoryDescriptionLimit,
  isDescriptionOverLimit,
} from "@/data/admin/categoryModal";
import type {
  CategoryFormInput,
  FeedbackCategory,
} from "@/data/admin/categories";
import CategoryModalShell from "./CategoryModalShell";

interface CategoryFormModalProps {
  category: FeedbackCategory | null;
  categories: FeedbackCategory[];
  onClose: () => void;
  onSave: (input: CategoryFormInput) => void;
}

type CategoryErrorField = "name" | "description";
type CategoryErrors = Partial<Record<CategoryErrorField, string>>;

const defaultValues: CategoryFormInput = {
  name: "",
  description: "",
  icon: "comment-dots",
  color: "#2563EB",
  status: "Active",
};

const fieldBaseClasses =
  "w-full rounded-xl border bg-[#F7F8FC] px-3.5 text-sm text-slate-700 outline-none transition";

export default function CategoryFormModal({
  category,
  categories,
  onClose,
  onSave,
}: CategoryFormModalProps) {
  const [values, setValues] = useState<CategoryFormInput>(() =>
    category
      ? {
          name: category.name,
          description: category.description,
          icon: category.icon,
          color: category.color,
          status: category.status,
        }
      : defaultValues,
  );
  const [errors, setErrors] = useState<CategoryErrors>({});

  const fieldId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const nameId = `${fieldId}-category-name`;
  const descriptionId = `${fieldId}-category-description`;
  const nameErrorId = `${fieldId}-category-name-error`;
  const descriptionErrorId = `${fieldId}-category-description-error`;

  const nameRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  const updateField = <Key extends keyof CategoryFormInput>(
    key: Key,
    value: CategoryFormInput[Key],
  ) => {
    setValues((previous) => ({ ...previous, [key]: value }));

    if (key !== "name" && key !== "description") return;

    const field = key as CategoryErrorField;

    setErrors((previous) => {
      if (!previous[field]) return previous;

      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const validate = (): CategoryErrors => {
    const nextErrors: CategoryErrors = {};
    const trimmedName = values.name.trim();

    if (!trimmedName) {
      nextErrors.name = "Category name is required.";
    } else {
      const duplicate = categories.some(
        (item) =>
          item.id !== category?.id &&
          item.name.toLowerCase() === trimmedName.toLowerCase(),
      );

      if (duplicate) {
        nextErrors.name = "A category with this name already exists.";
      }
    }

    if (isDescriptionOverLimit(values.description)) {
      nextErrors.description = `Description must be ${categoryDescriptionLimit} characters or fewer.`;
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }

    if (nextErrors.description) {
      descriptionRef.current?.focus();
      return;
    }

    onSave(values);
  };

  const descriptionOverLimit = isDescriptionOverLimit(values.description);

  return (
    <CategoryModalShell
      labelledBy="category-form-title"
      onClose={onClose}
      maxWidthClass="max-w-md">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-h-[80vh] overflow-y-auto p-4 sm:p-5">
        <div className="mb-3 border-b border-slate-100 pb-2.5 pr-10">
          <h2
            id="category-form-title"
            className="text-base font-bold text-[#111827]">
            {category ? "Edit Category" : "Add Category"}
          </h2>

          <p className="mt-0.5 text-[11px] text-[#64748B]">
            {category
              ? "Update how this category is labeled and used across feedback."
              : "Create a new category to organize customer feedback."}
          </p>
        </div>

        <div className="mb-3">
          <label
            htmlFor={nameId}
            className="mb-1 block text-xs font-semibold text-[#111827]">
            Category Name *
          </label>

          <input
            ref={nameRef}
            id={nameId}
            type="text"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="e.g. Customer Support"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={nameErrorId}
            className={`${fieldBaseClasses} py-2 ${
              errors.name
                ? "border-red-400 focus:border-red-600 focus:ring-2 focus:ring-red-100"
                : "border-[#E2E5EC] focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100"
            }`}
          />

          <p
            id={nameErrorId}
            aria-live="polite"
            className={`mt-1.5 text-xs text-red-500 ${
              errors.name ? "" : "hidden"
            }`}>
            {errors.name}
          </p>
        </div>

        <div className="mb-3">
          <div className="mb-1 flex items-center justify-between">
            <label
              htmlFor={descriptionId}
              className="text-xs font-semibold text-[#111827]">
              Description
            </label>

            <span
              className={
                descriptionOverLimit
                  ? "text-xs font-semibold text-red-500"
                  : "text-xs text-[#94A3B8]"
              }>
              {values.description.length}/{categoryDescriptionLimit}
            </span>
          </div>

          <textarea
            ref={descriptionRef}
            id={descriptionId}
            rows={2}
            value={values.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder="Add a description for this category..."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={descriptionErrorId}
            className={`${fieldBaseClasses} py-2 ${
              errors.description
                ? "border-red-400 focus:border-red-600 focus:ring-2 focus:ring-red-100"
                : "border-[#E2E5EC] focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100"
            }`}></textarea>

          <p
            id={descriptionErrorId}
            aria-live="polite"
            className={`mt-1.5 text-xs text-red-500 ${
              errors.description ? "" : "hidden"
            }`}>
            {errors.description}
          </p>
        </div>

        <CategoryStatusRow
          active={values.status === "Active"}
          onToggle={() =>
            updateField(
              "status",
              values.status === "Active" ? "Inactive" : "Active",
            )
          }
        />

        <div className="flex items-center justify-end border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="mr-3 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#64748B] transition hover:bg-slate-100">
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center rounded-xl bg-[#4338CA] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3] active:scale-95">
            {category ? "Save Changes" : "Save Category"}
          </button>
        </div>
      </form>
    </CategoryModalShell>
  );
}
