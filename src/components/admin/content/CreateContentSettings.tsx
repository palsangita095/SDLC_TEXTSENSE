"use client";

import {
  contentAuthorOptions,
  contentTypeOptions,
} from "@/data/admin/contentManagement";
import { createContentCategoryOptions } from "@/data/admin/createContent";
import type {
  CreateContentErrors,
  CreateContentFormValues,
  CreateContentStatus,
} from "@/type/type/createContent.type";
import type {
  ContentCategory,
  ContentType,
} from "@/type/type/contentManagement.type";

interface CreateContentSettingsProps {
  values: CreateContentFormValues;
  errors: CreateContentErrors;
  onChange: (patch: Partial<CreateContentFormValues>) => void;
}

const fieldClasses =
  "w-full rounded-lg border px-3 py-3 text-xs outline-none focus:border-[#4338CA]";

const normalBorderClasses = "border-[#E2E5EC]";

const errorBorderClasses = "border-red-400";

export default function CreateContentSettings({
  values,
  errors,
  onChange,
}: CreateContentSettingsProps) {
  return (
    <aside className="w-full shrink-0 lg:w-[300px] xl:w-[320px]">
      <div className="mb-5 rounded-xl border border-[#E2E5EC] bg-white p-5">
        <h3 className="mb-1 text-sm font-bold text-[#111827]">
          Content Details
        </h3>

        <p className="mb-5 text-xs text-[#94A3B8]">
          Manage your content information.
        </p>

        <label
          htmlFor="contentType"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Content Type <span className="text-red-500">*</span>
        </label>

        <div className="mb-4">
          <select
            id="contentType"
            required
            value={values.type}
            onChange={(event) =>
              onChange({ type: event.target.value as ContentType | "" })
            }
            aria-invalid={Boolean(errors.type)}
            className={`${fieldClasses} ${
              errors.type ? errorBorderClasses : normalBorderClasses
            }`}>
            <option value="">Select Type</option>
            {contentTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {errors.type && (
            <p className="mt-1 text-[11px] text-red-500">{errors.type}</p>
          )}
        </div>

        <label
          htmlFor="contentCategory"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Category <span className="text-red-500">*</span>
        </label>

        <div className="mb-4">
          <select
            id="contentCategory"
            required
            value={values.category}
            onChange={(event) =>
              onChange({
                category: event.target.value as ContentCategory | "",
              })
            }
            aria-invalid={Boolean(errors.category)}
            className={`${fieldClasses} ${
              errors.category ? errorBorderClasses : normalBorderClasses
            }`}>
            <option value="">Select Category</option>
            {createContentCategoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {errors.category && (
            <p className="mt-1 text-[11px] text-red-500">{errors.category}</p>
          )}
        </div>

        <label
          htmlFor="contentAuthor"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Author <span className="text-red-500">*</span>
        </label>

        <div className="mb-4">
          <select
            id="contentAuthor"
            required
            value={values.author}
            onChange={(event) => onChange({ author: event.target.value })}
            aria-invalid={Boolean(errors.author)}
            className={`${fieldClasses} ${
              errors.author ? errorBorderClasses : normalBorderClasses
            }`}>
            <option value="">Select Author</option>
            {contentAuthorOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {errors.author && (
            <p className="mt-1 text-[11px] text-red-500">{errors.author}</p>
          )}
        </div>

        <label
          htmlFor="contentTags"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Tags
        </label>

        <input
          id="contentTags"
          type="text"
          value={values.tags}
          onChange={(event) => onChange({ tags: event.target.value })}
          placeholder="Enter tags separated by commas"
          className={`${fieldClasses} ${normalBorderClasses} mb-4`}
        />

        <label
          htmlFor="contentStatus"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Status
        </label>

        <select
          id="contentStatus"
          value={values.status}
          onChange={(event) =>
            onChange({ status: event.target.value as CreateContentStatus })
          }
          className={`${fieldClasses} ${normalBorderClasses}`}>
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
          <option value="Scheduled">Scheduled</option>
        </select>
      </div>

      <div className="mb-5 rounded-xl border border-[#E2E5EC] bg-white p-5">
        <h3 className="mb-5 text-sm font-bold text-[#111827]">
          Publishing Settings
        </h3>

        <label
          htmlFor="publishDate"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Publish Date
        </label>

        <div className="mb-4">
          <input
            id="publishDate"
            type="date"
            value={values.publishDate}
            onChange={(event) =>
              onChange({ publishDate: event.target.value })
            }
            aria-invalid={Boolean(errors.publishDate)}
            className={`${fieldClasses} ${
              errors.publishDate ? errorBorderClasses : normalBorderClasses
            }`}
          />

          {errors.publishDate && (
            <p className="mt-1 text-[11px] text-red-500">
              {errors.publishDate}
            </p>
          )}
        </div>

        <label
          htmlFor="publishTime"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Publish Time
        </label>

        <div className="mb-4">
          <input
            id="publishTime"
            type="time"
            value={values.publishTime}
            onChange={(event) =>
              onChange({ publishTime: event.target.value })
            }
            aria-invalid={Boolean(errors.publishTime)}
            className={`${fieldClasses} ${
              errors.publishTime ? errorBorderClasses : normalBorderClasses
            }`}
          />

          {errors.publishTime && (
            <p className="mt-1 text-[11px] text-red-500">
              {errors.publishTime}
            </p>
          )}
        </div>

        <div className="border-t border-[#E2E5EC] pt-4">
          <label className="flex cursor-pointer items-center justify-between">
            <span className="text-xs font-semibold text-[#475569]">
              Scheduled Publishing
            </span>

            <input
              type="checkbox"
              checked={values.scheduledPublishing}
              onChange={(event) =>
                onChange({ scheduledPublishing: event.target.checked })
              }
              className="h-4 w-4 accent-[#4338CA]"
            />
          </label>
        </div>
      </div>

      <div className="mb-5 rounded-xl border border-[#E2E5EC] bg-white p-5">
        <h3 className="mb-4 text-sm font-bold text-[#111827]">
          Featured Content
        </h3>

        <label className="mb-4 flex cursor-pointer items-center justify-between">
          <span className="text-xs text-[#475569]">Featured Article</span>

          <input
            type="checkbox"
            checked={values.featured}
            onChange={(event) =>
              onChange({ featured: event.target.checked })
            }
            className="h-4 w-4 accent-[#4338CA]"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between">
          <span className="text-xs text-[#475569]">
            Display on Public Website
          </span>

          <input
            type="checkbox"
            checked={values.displayOnWebsite}
            onChange={(event) =>
              onChange({ displayOnWebsite: event.target.checked })
            }
            className="h-4 w-4 accent-[#4338CA]"
          />
        </label>
      </div>

      <div className="mb-5 rounded-xl border border-[#E2E5EC] bg-white p-5">
        <h3 className="mb-5 text-sm font-bold text-[#111827]">SEO Settings</h3>

        <label
          htmlFor="seoTitle"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          SEO Title
        </label>

        <input
          id="seoTitle"
          type="text"
          value={values.seoTitle}
          onChange={(event) => onChange({ seoTitle: event.target.value })}
          placeholder="Enter SEO title"
          className={`${fieldClasses} ${normalBorderClasses} mb-4`}
        />

        <label
          htmlFor="metaDescription"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Meta Description
        </label>

        <textarea
          id="metaDescription"
          rows={4}
          value={values.metaDescription}
          onChange={(event) =>
            onChange({ metaDescription: event.target.value })
          }
          placeholder="Enter meta description"
          className={`${fieldClasses} ${normalBorderClasses} mb-4 resize-none`}
        />

        <label
          htmlFor="focusKeyword"
          className="mb-2 block text-xs font-semibold text-[#475569]">
          Focus Keyword
        </label>

        <input
          id="focusKeyword"
          type="text"
          value={values.focusKeyword}
          onChange={(event) =>
            onChange({ focusKeyword: event.target.value })
          }
          placeholder="Enter focus keyword"
          className={`${fieldClasses} ${normalBorderClasses}`}
        />
      </div>
    </aside>
  );
}
