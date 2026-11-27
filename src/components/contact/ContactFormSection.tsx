"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { toast } from "sonner";

type FormValues = {
  fullName: string;
  workEmail: string;
  companyName: string;
  subject: string;
  message: string;
  privacyPolicy: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  workEmail: "",
  companyName: "",
  subject: "",
  message: "",
  privacyPolicy: false,
};

const validateForm = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!emailPattern.test(values.workEmail.trim())) {
    errors.workEmail = "Please enter a valid email address.";
  }

  if (!values.companyName.trim()) {
    errors.companyName = "Please enter your company name.";
  }

  if (!values.subject) {
    errors.subject = "Please select a subject.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message.";
  }

  if (!values.privacyPolicy) {
    errors.privacyPolicy = "Please agree to the Privacy Policy.";
  }

  return errors;
};

const helpOptions = [
  {
    title: "Product & Technical Support",
    description:
      "Get help with setup, integrations, dashboards, and troubleshooting your account.",
    iconPath:
      "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
  },
  {
    title: "Sales & Partnerships",
    description:
      "Explore plans, request a demo, or discuss custom solutions and partnerships.",
    iconPath:
      "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "General Enquiries",
    description:
      "Questions about TEXTSENSE, press, careers, or anything else on your mind.",
    iconPath:
      "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

const ContactFormSection = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setShowSuccess(false);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setShowSuccess(false);
      return;
    }

    setIsSubmitting(true);
    try {
      await API.post(endpoints.public.contact, {
        full_name: values.fullName.trim(),
        email: values.workEmail.trim(),
        company: values.companyName.trim(),
        subject: values.subject,
        message: values.message.trim(),
      });
      setShowSuccess(true);
      setValues(initialValues);
      setErrors({});

      window.requestAnimationFrame(() => {
        successRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/60 py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-stretch -mx-4">
          <div className="mb-10 flex w-full px-4 lg:mb-0 lg:w-7/12">
            <div className="w-full rounded-3xl border border-gray-200/80 bg-white/95 p-6 shadow-xl sm:p-10">
              <div className="mb-7">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                  CONTACT US
                </span>

                <h2 className="mb-2 font-inter text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                  Send Us a Message
                </h2>

                <p className="text-xs text-gray-500 sm:text-sm">
                  Tell us what you need. Our team will get back to you.
                </p>
              </div>

              <form id="contactForm" noValidate onSubmit={handleSubmit}>
                <div className="flex flex-wrap -mx-2.5">
                  <div className="mb-5 w-full px-2.5 sm:w-1/2">
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-xs font-bold text-gray-800"
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>

                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(event) =>
                        updateField("fullName", event.target.value)
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby="fullNameError"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-xs text-gray-900 placeholder-gray-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none sm:text-sm"
                    />

                    <p
                      id="fullNameError"
                      className={`mt-1.5 text-[11px] font-medium text-rose-600 ${
                        errors.fullName ? "" : "hidden"
                      }`}
                    >
                      Please enter your full name.
                    </p>
                  </div>

                  <div className="mb-5 w-full px-2.5 sm:w-1/2">
                    <label
                      htmlFor="workEmail"
                      className="mb-2 block text-xs font-bold text-gray-800"
                    >
                      Work Email <span className="text-rose-500">*</span>
                    </label>

                    <div className="relative">
                      <input
                        type="email"
                        id="workEmail"
                        name="workEmail"
                        placeholder="name@company.com"
                        autoComplete="email"
                        value={values.workEmail}
                        onChange={(event) =>
                          updateField("workEmail", event.target.value)
                        }
                        aria-invalid={Boolean(errors.workEmail)}
                        aria-describedby="workEmailError"
                        className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3 pl-4 pr-10 text-xs text-gray-900 placeholder-gray-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none sm:text-sm"
                      />

                      <span
                        id="emailErrorIcon"
                        className={`absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-rose-600 text-[11px] font-bold text-white ${
                          errors.workEmail ? "flex" : "hidden"
                        }`}
                      >
                        !
                      </span>
                    </div>

                    <p
                      id="workEmailError"
                      className={`mt-1.5 text-[11px] font-medium text-rose-600 ${
                        errors.workEmail ? "" : "hidden"
                      }`}
                    >
                      Please enter a valid email address.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap -mx-2.5">
                  <div className="mb-5 w-full px-2.5 sm:w-1/2">
                    <label
                      htmlFor="companyName"
                      className="mb-2 block text-xs font-bold text-gray-800"
                    >
                      Company Name <span className="text-rose-500">*</span>
                    </label>

                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      placeholder="Enter your company name"
                      autoComplete="organization"
                      value={values.companyName}
                      onChange={(event) =>
                        updateField("companyName", event.target.value)
                      }
                      aria-invalid={Boolean(errors.companyName)}
                      aria-describedby="companyError"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-xs text-gray-900 placeholder-gray-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none sm:text-sm"
                    />

                    <p
                      id="companyError"
                      className={`mt-1.5 text-[11px] font-medium text-rose-600 ${
                        errors.companyName ? "" : "hidden"
                      }`}
                    >
                      Please enter your company name.
                    </p>
                  </div>

                  <div className="mb-5 w-full px-2.5 sm:w-1/2">
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-xs font-bold text-gray-800"
                    >
                      Subject <span className="text-rose-500">*</span>
                    </label>

                    <select
                      id="subject"
                      name="subject"
                      value={values.subject}
                      onChange={(event) =>
                        updateField("subject", event.target.value)
                      }
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby="subjectError"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-xs text-gray-600 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none sm:text-sm"
                    >
                      <option value="">Select a subject</option>
                      <option value="product-support">
                        Product &amp; Technical Support
                      </option>
                      <option value="sales-demo">
                        Sales &amp; Partnerships
                      </option>
                      <option value="general-enquiry">General Enquiries</option>
                    </select>

                    <p
                      id="subjectError"
                      className={`mt-1.5 text-[11px] font-medium text-rose-600 ${
                        errors.subject ? "" : "hidden"
                      }`}
                    >
                      Please select a subject.
                    </p>
                  </div>
                </div>

                <div className="mb-5">
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-bold text-gray-800"
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us how we can help you..."
                    value={values.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby="messageError"
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-xs text-gray-900 placeholder-gray-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none sm:text-sm"
                  ></textarea>

                  <p
                    id="messageError"
                    className={`mt-1.5 text-[11px] font-medium text-rose-600 ${
                      errors.message ? "" : "hidden"
                    }`}
                  >
                    Please enter your message.
                  </p>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="privacyPolicy"
                    className="inline-flex cursor-pointer items-center"
                  >
                    <input
                      type="checkbox"
                      id="privacyPolicy"
                      name="privacyPolicy"
                      checked={values.privacyPolicy}
                      onChange={(event) =>
                        updateField("privacyPolicy", event.target.checked)
                      }
                      aria-invalid={Boolean(errors.privacyPolicy)}
                      aria-describedby="privacyError"
                      className="mr-2.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />

                    <span className="text-xs text-gray-600">
                      I agree to the{" "}
                      <a
                        href="#privacy"
                        className="font-semibold text-indigo-600 hover:underline"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>

                  <p
                    id="privacyError"
                    className={`mt-1.5 text-[11px] font-medium text-rose-600 ${
                      errors.privacyPolicy ? "" : "hidden"
                    }`}
                  >
                    Please agree to the Privacy Policy.
                  </p>
                </div>

                <div className="mb-6">
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center rounded-xl bg-indigo-900 px-6 py-3.5 text-xs font-semibold text-white shadow-lg shadow-indigo-900/20 transition-all duration-300 hover:bg-indigo-800 sm:text-sm"
                  >
                    <span className="mr-2">Send Message</span>
                    <span>&rarr;</span>
                  </button>
                </div>

                <div
                  ref={successRef}
                  aria-live="polite"
                  className={`border-t border-gray-100 pt-5 ${
                    showSuccess ? "" : "hidden"
                  }`}
                >
                  <span className="mb-3 block text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    SUCCESS STATE
                  </span>

                  <div className="flex items-center rounded-2xl border border-gray-200/80 bg-gray-50/90 p-4">
                    <div className="mr-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>

                    <div>
                      <h4 className="mb-0.5 text-xs font-bold text-gray-900 sm:text-sm">
                        Message sent successfully
                      </h4>

                      <p className="text-[11px] text-gray-500">
                        Thanks for reaching out. Our team will reply within 24
                        business hours.
                      </p>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="flex w-full flex-col justify-between px-4 lg:w-5/12">
            <div className="mb-6">
              <div className="mb-6">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                  SUPPORT
                </span>

                <h3 className="mb-1.5 font-inter text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
                  How can we help?
                </h3>

                <p className="text-xs text-gray-500 sm:text-sm">
                  Choose the path that fits your needs best.
                </p>
              </div>

              {helpOptions.map((option, index) => (
                <div
                  key={option.title}
                  className={`flex items-start rounded-2xl border border-gray-200/80 bg-white/95 p-5 shadow-md transition-all duration-300 hover:border-indigo-200 ${
                    index < helpOptions.length - 1 ? "mb-4" : ""
                  }`}
                >
                  <div className="mr-3.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={option.iconPath}
                      />
                    </svg>
                  </div>

                  <div>
                    <h4 className="mb-1 text-xs font-bold text-gray-900 sm:text-sm">
                      {option.title}
                    </h4>

                    <p className="text-[11px] leading-relaxed text-gray-500 sm:text-xs">
                      {option.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-indigo-950 p-6 text-white shadow-xl">
              <div className="mb-2 flex items-center">
                <span className="mr-2.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-200">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </span>

                <h4 className="text-xs font-bold text-white sm:text-sm">
                  Prefer a quick answer?
                </h4>
              </div>

              <p className="text-[11px] leading-relaxed text-indigo-200/90 sm:text-xs">
                Browse our FAQ below to find instant answers to the most common
                questions about TEXTSENSE.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
