"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { getErrorMessage } from "@/services/helpers/global.helper";
import { useDashboard } from "../dashboard-context";
import FeedbackDetailsCard from "./FeedbackDetailsCard";
import InsightsTipsCard from "./InsightsTipsCard";
import RecentSubmissions from "./RecentSubmissions";
import SubmissionDetailsModal from "./SubmissionDetailsModal";
import {
  initialFeedbackForm,
  type FeedbackFormErrors,
  type FeedbackFormState,
  type FeedbackSentiment,
  type RecentSubmission,
  type UpdateFeedbackField,
} from "./submitFeedbackData";

export default function SubmitFeedbackPage() {
  const router = useRouter();
  const {
    categories: contextCategories,
    myFeedbacks,
    isLoadingFeedbacks,
    refreshDashboard,
    refreshNotifications,
  } = useDashboard();
  const [form, setForm] = useState<FeedbackFormState>(initialFeedbackForm);
  const [errors, setErrors] = useState<FeedbackFormErrors>({});
  const [successVisible, setSuccessVisible] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [activeSubmission, setActiveSubmission] =
    useState<RecentSubmission | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [fetchedCategories, setFetchedCategories] = useState<{ id: number; name: string }[]>([]);

  const categoriesList = useMemo(() => {
    const source = contextCategories.length > 0 ? contextCategories : fetchedCategories;
    return source
      .filter((c) => ("active" in c ? c.active !== false : true))
      .map((c) => ({ id: c.id, name: c.name }));
  }, [contextCategories, fetchedCategories]);

  useEffect(() => {
    if (contextCategories.length > 0) return;
    let ignore = false;
    setIsLoadingCategories(true);
    API.get(endpoints.admin.categories)
      .then((res) => {
        const catData = res.data;
        const cats = Array.isArray(catData) ? catData : catData?.categories || [];
        if (Array.isArray(cats) && !ignore) {
          setFetchedCategories(cats);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!ignore) setIsLoadingCategories(false);
      });
    return () => {
      ignore = true;
    };
  }, [contextCategories.length]);

  useEffect(() => {
    if (categoriesList.length > 0 && !categoriesList.some((c) => c.name === form.category)) {
      setForm((prev) => ({ ...prev, category: categoriesList[0].name }));
    }
  }, [categoriesList, form.category]);

  const submissions = useMemo<RecentSubmission[]>(() => {
    return myFeedbacks.slice(0, 8).map((item) => ({
      id: `FB-${item.id}`,
      category: item.categoryName,
      sentiment: item.sentiment === "Unknown" ? "Neutral" : item.sentiment,
      date: item.date,
      status:
        item.status === "REVIEWED"
          ? "Analyzed"
          : item.status === "NEEDS_ATTENTION"
            ? "Under Review"
            : "Processing",
      title: item.title,
      message: item.text,
    }));
  }, [myFeedbacks]);

  useEffect(() => {
    if (!successVisible) return;

    const timeout = window.setTimeout(() => setSuccessVisible(false), 5000);

    return () => window.clearTimeout(timeout);
  }, [successVisible]);

  const updateField: UpdateFeedbackField = (field, value) => {
    setForm((current) => {
      const next = { ...current };
      next[field] = value;
      return next;
    });

    setErrors((current) => {
      const next = { ...current };
      delete next[field as keyof FeedbackFormErrors];
      return next;
    });
  };

  const validate = (): FeedbackFormErrors => {
    const nextErrors: FeedbackFormErrors = {};

    if (!form.title.trim()) {
      nextErrors.title = "Please enter a feedback title.";
    }

    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter at least 10 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccessVisible(false);
      return;
    }

    const selectedCat = categoriesList.find(
      (c) => c.name.toLowerCase() === form.category.toLowerCase(),
    ) ?? categoriesList[0];

    if (!selectedCat) {
      setSubmitError("No feedback categories are available right now.");
      toast.error("No feedback categories are available right now.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await API.post(endpoints.feedback.create, {
        title: form.title.trim(),
        text: form.message.trim(),
        category: selectedCat.id,
        source: (form.source || "website").toLowerCase(),
      });

      setForm({
        ...initialFeedbackForm,
        category: categoriesList[0]?.name ?? initialFeedbackForm.category,
      });
      setErrors({});
      setSuccessVisible(true);
      toast.success("Feedback submitted successfully.");

      await Promise.allSettled([refreshDashboard(), refreshNotifications()]);
    } catch (error) {
      const msg = getErrorMessage(error);
      setSubmitError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push("/dashboard");
  };

  return (
    <main>
      <div id="submit-feedback" className="px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        <div className="container mx-auto w-full max-w-7xl">
          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Feedback
            </p>

            <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Submit New Feedback
            </h3>

            <p className="pt-2 text-sm leading-6 text-slate-500">
              Capture customer feedback and let TEXTSENSE analyze sentiment,
              themes and urgency in real time.
            </p>
          </div>

          {successVisible && (
            <div
              role="status"
              className="mb-6 flex items-start justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs text-white">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>

                <div>
                  <p className="font-bold">Feedback submitted successfully</p>
                  <p className="mt-0.5 text-xs leading-5 text-emerald-700">
                    Your feedback has been queued for AI analysis and added to
                    Recent Submissions.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSuccessVisible(false)}
                aria-label="Dismiss success message"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-emerald-700 transition hover:bg-emerald-100">
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
              <p>
                <i className="fa-solid fa-circle-exclamation mr-2" aria-hidden="true"></i>
                {submitError}
              </p>
              <button
                type="button"
                onClick={() => setSubmitError(null)}
                aria-label="Dismiss error message"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-rose-700 transition hover:bg-rose-100">
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>
          )}

          <form
            id="submitFeedbackForm"
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <FeedbackDetailsCard
                form={form}
                errors={errors}
                categories={categoriesList}
                isLoadingCategories={isLoadingCategories}
                onChange={updateField}
              />
            </div>

            <div className="space-y-6">
              <InsightsTipsCard />
            </div>

            <div className="flex flex-col-reverse gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between lg:col-span-3">
              <p className="text-xs text-slate-500">
                <i
                  className="fa-solid fa-lock mr-2 text-slate-400"
                  aria-hidden="true"></i>
                Your feedback is encrypted and securely stored.
              </p>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
                  {isSubmitting ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true"></i>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane mr-2" aria-hidden="true"></i>
                      Submit Feedback
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          <RecentSubmissions
            submissions={submissions}
            onView={setActiveSubmission}
          />
        </div>
      </div>

      <SubmissionDetailsModal
        submission={activeSubmission}
        onClose={() => setActiveSubmission(null)}
      />
    </main>
  );
}
