"use client";

import { useState } from "react";
import type { ReactNode } from "react";

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const faqs: FaqItem[] = [
  {
    question: "How does TEXTSENSE analyze customer feedback?",
    answer:
      "TEXTSENSE uses advanced AI to read customer comments, reviews, surveys and support messages, then detects sentiment, extracts keywords and themes, and groups them into clear, actionable insights. Results are presented in dashboards your team can act on immediately.",
  },
  {
    question: "Can I request a product demo?",
    answer:
      "Yes! You can reach out through our contact form above under Sales & Partnerships or email our sales team directly to schedule a personalized walkthrough of TEXTSENSE tailored to your workflow.",
  },
  {
    question: "Which languages does TEXTSENSE support?",
    answer:
      "TEXTSENSE supports 26+ languages with high-accuracy sentiment classification, keyword extraction, and theme clustering so global teams can analyze multilingual feedback in one unified place.",
  },
  {
    question: "How can I contact technical support?",
    answer: (
      <>
        You can contact our technical support team by sending a message through
        the contact form with Product &amp; Technical Support selected, or by
        emailing{" "}
        <span className="font-semibold text-indigo-600">
          support@textsense.ai
        </span>
        .
      </>
    ),
  },
  {
    question: "How quickly will I receive a response?",
    answer:
      "Our team typically responds within 24 business hours during regular business hours (Monday–Friday, 9 AM–6 PM).",
  },
];

const ContactFaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-indigo-50/20 to-white py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-indigo-600">
            FAQ
          </span>

          <h2 className="mb-3 font-inter text-3xl font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="text-xs font-medium text-gray-500 sm:text-sm">
            Quick answers to the questions we hear most often.
          </p>
        </div>

        <div
          id="faqAccordion"
          className="mx-auto flex w-full max-w-4xl flex-col"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const contentId = `faq-content-${index + 1}`;

            return (
              <div
                key={faq.question}
                className={`faq-item w-full overflow-hidden rounded-2xl border transition-all duration-300 ${
                  index < faqs.length - 1 ? "mb-4" : ""
                } ${
                  isOpen
                    ? "border-indigo-200/90 bg-white shadow-lg"
                    : "border-gray-200/80 bg-white/95 shadow-sm"
                }`}
              >
                <button
                  type="button"
                  className={`faq-trigger flex w-full cursor-pointer items-center justify-between px-5 py-5 text-left transition-colors sm:px-6 ${
                    isOpen
                      ? "bg-white hover:bg-indigo-50/30"
                      : "bg-white hover:bg-gray-50/80"
                  }`}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="pr-4 text-sm font-bold text-gray-900 sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`faq-icon-box flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen
                        ? "bg-indigo-600 text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    <span className="faq-icon-symbol text-base font-bold leading-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </span>
                </button>

                <div
                  id={contentId}
                  className={`faq-content px-5 pb-6 pt-1 sm:px-6 ${
                    isOpen ? "" : "hidden"
                  }`}
                >
                  <div className="border-t border-gray-100 pt-3">
                    <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactFaqSection;
