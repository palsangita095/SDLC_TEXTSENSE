"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  articleCategories,
  latestArticles,
  type ArticleCard,
} from "./articlesData";

const ArticleTile = ({
  article,
  featured = false,
}: {
  article: ArticleCard;
  featured?: boolean;
}) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_10px_35px_rgba(21,26,43,0.04)] transition duration-500 hover:-translate-y-1 hover:border-[#C7D2FE] hover:shadow-[0_24px_60px_rgba(21,26,43,0.10)]">
      <div
        className={`relative w-full overflow-hidden bg-[#EEF2FF] ${
          featured ? "h-[260px] sm:h-[330px]" : "h-[190px] sm:h-[210px]"
        }`}
      >
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 68vw, 100vw"
              : "(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10142F]/20 via-transparent to-transparent"></div>
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#4338CA] shadow-sm">
          {article.category}
        </span>
      </div>

      <div
        className={`flex flex-1 flex-col ${
          featured ? "p-6 sm:p-8" : "p-5 sm:p-6"
        }`}
      >
        <h3
          className={`font-manrope font-bold leading-snug text-[#151A2B] ${
            featured ? "text-2xl sm:text-[30px]" : "text-lg"
          }`}
        >
          {article.title}
        </h3>

        <p
          className={`mt-3 leading-7 text-[#64748B] ${
            featured ? "text-sm sm:text-base" : "line-clamp-2 text-sm"
          }`}
        >
          {article.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#EEF1F6] pt-4">
          <Image
            src={article.authorImage}
            alt={article.author}
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[#151A2B]">
              {article.author}
            </p>
            <p className="mt-0.5 text-[11px] text-[#94A3B8]">
              {article.date} &bull; {article.readTime}
            </p>
          </div>
          <Link
            href="#latest-insights"
            aria-label={`Read ${article.title}`}
            className="ml-auto inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-xs text-[#4338CA] transition hover:border-[#4338CA] hover:bg-[#4338CA] hover:text-white"
          >
            <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </article>
  );
};

const LatestInsightsSection = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("latest");

  const visibleArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = latestArticles.filter((article) => {
      const matchesCategory =
        category === "All Categories" || article.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [article.title, article.excerpt, article.author, article.category]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "oldest") {
        return a.dateISO.localeCompare(b.dateISO);
      }
      if (sort === "popular") {
        return b.popularity - a.popularity;
      }
      return b.dateISO.localeCompare(a.dateISO);
    });
  }, [category, query, sort]);

  return (
    <section id="latest-insights" className="bg-[#F7F8FC] py-16 sm:py-20 lg:py-28">
      <div className="article-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center rounded-full border border-[#DCE3FF] bg-[#EEF2FF] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#4338CA]">
            Knowledge Hub
          </span>

          <h2 className="font-manrope text-3xl font-bold leading-[1.15] text-[#151A2B] sm:text-4xl lg:text-[46px]">
            Explore the Latest Insights
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#64748B] sm:text-base">
            Deep dives into the future of feedback and machine learning.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-[20px] border border-[#E2E8F0] bg-white p-3 shadow-sm lg:flex-row lg:items-center">
          <div className="flex h-12 flex-1 items-center rounded-xl bg-[#F8F9FC] px-4">
            <i className="fa-solid fa-magnifying-glass mr-3 text-sm text-[#94A3B8]"></i>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search articles"
              placeholder="Search articles, topics, or authors..."
              className="h-full w-full border-0 bg-transparent font-inter text-sm text-[#151A2B] outline-none placeholder:text-[#94A3B8]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[430px]">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by category"
              className="h-12 rounded-xl border border-[#E2E8F0] bg-white px-4 font-inter text-sm font-medium text-[#475569] outline-none transition focus:border-[#C7D2FE]"
            >
              {articleCategories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort articles"
              className="h-12 rounded-xl border border-[#E2E8F0] bg-white px-4 font-inter text-sm font-medium text-[#475569] outline-none transition focus:border-[#C7D2FE]"
            >
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {visibleArticles.length === 0 ? (
          <div className="mt-10 rounded-[24px] border border-dashed border-[#C7D2FE] bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF2FF] text-xl text-[#4338CA]">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#151A2B]">
              No articles found
            </h3>
            <p className="mt-2 text-sm text-[#64748B]">
              Try a different search term or category.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[68%_32%]">
              <ArticleTile article={visibleArticles[0]} featured />

              {visibleArticles[1] && (
                <div className="flex">
                  <ArticleTile article={visibleArticles[1]} />
                </div>
              )}
            </div>

            {visibleArticles.length > 2 && (
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {visibleArticles.slice(2).map((article) => (
                  <ArticleTile key={article.id} article={article} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default LatestInsightsSection;
