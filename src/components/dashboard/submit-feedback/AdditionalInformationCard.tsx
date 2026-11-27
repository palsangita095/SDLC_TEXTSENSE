"use client";

import AttachmentDropzone from "./AttachmentDropzone";
import type {
  FeedbackFormErrors,
  FeedbackFormState,
  UpdateFeedbackField,
} from "./submitFeedbackData";

interface AdditionalInformationCardProps {
  form: FeedbackFormState;
  errors: FeedbackFormErrors;
  onChange: UpdateFeedbackField;
}

const fieldClasses =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#493BD0] focus:bg-white focus:ring-2 focus:ring-indigo-100";
const errorFieldClasses =
  "border-rose-400 focus:border-rose-500 focus:ring-rose-100";
const labelClasses =
  "mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400";

export default function AdditionalInformationCard({
  form,
  errors,
  onChange,
}: AdditionalInformationCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
          3
        </span>

        <div>
          <h4 className="text-base font-bold text-slate-900">
            Additional Information
          </h4>
          <p className="mt-1 text-sm text-slate-500">
            Attach supporting context and contact details.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <AttachmentDropzone
          file={form.attachment}
          error={errors.attachment}
          onChange={(file) => onChange("attachment", file)}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="feedbackEmail" className={labelClasses}>
              Email Address
            </label>

            <input
              id="feedbackEmail"
              type="email"
              value={form.email}
              onChange={(event) => onChange("email", event.target.value)}
              placeholder="customer@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "feedbackEmailError" : undefined
              }
              className={`${fieldClasses} ${
                errors.email ? errorFieldClasses : ""
              }`}
            />

            {errors.email && (
              <p
                id="feedbackEmailError"
                className="mt-2 text-xs font-medium text-rose-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="feedbackPhone" className={labelClasses}>
              Phone Number
            </label>

            <input
              id="feedbackPhone"
              type="tel"
              value={form.phone}
              onChange={(event) => onChange("phone", event.target.value)}
              placeholder="+1 (555) 000-0000"
              className={fieldClasses}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="terms"
            className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
            <input
              id="terms"
              type="checkbox"
              checked={form.terms}
              onChange={(event) => onChange("terms", event.target.checked)}
              aria-invalid={Boolean(errors.terms)}
              aria-describedby={errors.terms ? "termsError" : undefined}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 accent-indigo-600"
            />

            <span>
              I confirm this feedback is accurate and I have permission to
              share it. I agree to the{" "}
              <span className="font-semibold text-indigo-600 underline underline-offset-2">
                Privacy Policy
              </span>
              .
            </span>
          </label>

          {errors.terms && (
            <p
              id="termsError"
              className="mt-2 text-xs font-medium text-rose-600">
              {errors.terms}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
