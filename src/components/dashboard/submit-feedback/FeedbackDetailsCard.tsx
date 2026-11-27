"use client";

import FeedbackTypeSelector from "./FeedbackTypeSelector";
import {
  feedbackSources,
  relatedProducts,
  type FeedbackFormErrors,
  type FeedbackFormState,
  type UpdateFeedbackField,
} from "./submitFeedbackData";

interface FeedbackDetailsCardProps {
  form: FeedbackFormState;
  errors: FeedbackFormErrors;
  categories?: { id: number; name: string }[];
  isLoadingCategories?: boolean;
  onChange: UpdateFeedbackField;
}

const fieldClasses =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#493BD0] focus:bg-white focus:ring-2 focus:ring-indigo-100";
const errorFieldClasses =
  "border-rose-400 focus:border-rose-500 focus:ring-rose-100";
const labelClasses =
  "mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400";

export default function FeedbackDetailsCard({
  form,
  errors,
  categories = [],
  isLoadingCategories = false,
  onChange,
}: FeedbackDetailsCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
          <i className="fa-regular fa-comment-dots text-indigo-600"></i>
        </span>

        <div>
          <h4 className="text-base font-bold text-slate-900">
            Feedback Details
          </h4>
          <p className="mt-1 text-sm text-slate-500">
            Tell us what happened and where it came from.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="feedbackTitle" className={labelClasses}>
            Feedback Title <span className="text-rose-500">*</span>
          </label>

          <input
            id="feedbackTitle"
            type="text"
            value={form.title}
            onChange={(event) => onChange("title", event.target.value)}
            placeholder="Summarize the feedback in a few words"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "feedbackTitleError" : undefined}
            className={`${fieldClasses} ${errors.title ? errorFieldClasses : ""}`}
          />

          {errors.title && (
            <p
              id="feedbackTitleError"
              className="mt-2 text-xs font-medium text-rose-600">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="feedbackMessage" className={labelClasses}>
            Detailed Message <span className="text-rose-500">*</span>
          </label>

          <textarea
            id="feedbackMessage"
            rows={5}
            maxLength={1000}
            value={form.message}
            onChange={(event) => onChange("message", event.target.value)}
            placeholder="Describe what the customer shared, including any relevant context..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "feedbackMessageError" : undefined
            }
            className={`${fieldClasses} resize-none ${
              errors.message ? errorFieldClasses : ""
            }`}></textarea>

          <div className="mt-2 flex items-center justify-between gap-3">
            {errors.message ? (
              <p
                id="feedbackMessageError"
                className="text-xs font-medium text-rose-600">
                {errors.message}
              </p>
            ) : (
              <span></span>
            )}

            <p className="text-[11px] text-slate-400">
              {form.message.length}/1000
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="feedbackCategory" className={labelClasses}>
              Category
            </label>

            <select
              id="feedbackCategory"
              value={form.category}
              onChange={(event) => onChange("category", event.target.value)}
              disabled={isLoadingCategories && categories.length === 0}
              className={fieldClasses}>
              {categories.length === 0 ? (
                <option value="">
                  {isLoadingCategories ? "Loading categories..." : "No categories available"}
                </option>
              ) : (
                categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))
              )}
            </select>
          </div>

          <div>
            <label htmlFor="feedbackProduct" className={labelClasses}>
              Related Product
            </label>

            <select
              id="feedbackProduct"
              value={form.product}
              onChange={(event) => onChange("product", event.target.value)}
              className={fieldClasses}>
              {relatedProducts.map((product) => (
                <option key={product} value={product}>
                  {product}
                </option>
              ))}
            </select>
          </div>
        </div>

        <FeedbackTypeSelector
          value={form.type}
          onChange={(value) => onChange("type", value)}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="feedbackSource" className={labelClasses}>
              Source
            </label>

            <select
              id="feedbackSource"
              value={form.source}
              onChange={(event) => onChange("source", event.target.value)}
              className={fieldClasses}>
              {feedbackSources.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="orderNumber" className={labelClasses}>
              Order Number
            </label>

            <input
              id="orderNumber"
              type="text"
              value={form.orderNumber}
              onChange={(event) => onChange("orderNumber", event.target.value)}
              placeholder="e.g. #ORD-10294 (optional)"
              className={fieldClasses}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
