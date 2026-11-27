"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { mostReadArticles } from "./articlesData";

const MostReadSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    setIsSubmitting(true);
    try {
      await API.post(endpoints.public.newsletter, {
        email: email.trim(),
        source: "articles_page",
      });
      toast.success("You're subscribed to the TEXTSENSE newsletter.");
      setEmail("");
    } catch {
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="most-read" className="bg-[#F7F8FC] py-16 sm:py-20 lg:py-28">
      <div className="article-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[68%_32%]">
          <div>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="mb-3 inline-flex items-center rounded-full border border-[#DCE3FF] bg-[#EEF2FF] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#4338CA]">
                  Curated For You
                </span>
                <h2 className="font-manrope text-3xl font-bold leading-[1.15] text-[#151A2B] sm:text-4xl">
                  Most Read This Month
                </h2>
              </div>

              <Link
                href="#latest-insights"
                className="hidden items-center text-sm font-semibold text-[#4338CA] transition hover:text-[#3730A3] sm:inline-flex"
              >
                View all articles
                <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
              </Link>
            </div>

            <div className="space-y-4">
              {mostReadArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 transition duration-300 hover:border-[#C7D2FE] hover:shadow-[0_16px_40px_rgba(21,26,43,0.08)] sm:gap-5 sm:p-5"
                >
                  <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-[#EEF2FF] sm:h-28 sm:w-36">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="144px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4338CA]">
                      {article.category}
                    </span>
                    <h3 className="mt-2 font-manrope text-sm font-bold leading-snug text-[#151A2B] sm:text-base">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-[11px] text-[#94A3B8] sm:text-xs">
                      {article.date} &bull; {article.readTime}
                    </p>
                  </div>

                  <Link
                    href="#latest-insights"
                    aria-label={`Read ${article.title}`}
                    className="my-auto hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-xs text-[#4338CA] transition hover:border-[#4338CA] hover:bg-[#4338CA] hover:text-white sm:inline-flex"
                  >
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <aside className="flex flex-col justify-center rounded-[24px] border border-[#DCE3FF] bg-[#EEF1FF] p-7 sm:p-8">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-xl text-[#4338CA] shadow-sm">
              <i className="fa-regular fa-paper-plane"></i>
            </div>

            <h3 className="font-manrope text-2xl font-bold leading-tight text-[#151A2B]">
              Get Smarter About Customer Feedback
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#64748B]">
              Join 5,000+ customer experience leaders who receive our bi-weekly
              deep dive on AI and feedback intelligence.
            </p>

            <form onSubmit={handleSubscribe} className="mt-7 space-y-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                className="h-12 w-full rounded-xl border border-[#DCE3FF] bg-white px-4 font-inter text-sm text-[#151A2B] outline-none transition placeholder:text-[#94A3B8] focus:border-[#4338CA]"
              />
              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#4338CA] text-sm font-semibold text-white transition hover:bg-[#3730A3]"
              >
                Subscribe
                <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
              </button>
            </form>

            <p className="mt-4 text-[11px] leading-5 text-[#94A3B8]">
              No spam, just insights. Unsubscribe at any time.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default MostReadSection;
