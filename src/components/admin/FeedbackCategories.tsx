"use client";

import Link from "next/link";
import { useMemo } from "react";
import { formatNumber } from "@/services/helpers/admin.helper";
import { useAppSeletor } from "@/services/helpers/redux";
import ProgressBar from "./ProgressBar";

const categoryPalette = [
  { colorClass: "bg-blue-600", labelClasses: "text-blue-700" },
  { colorClass: "bg-purple-600", labelClasses: "text-purple-700" },
  { colorClass: "bg-orange-500", labelClasses: "text-orange-700" },
  { colorClass: "bg-emerald-600", labelClasses: "text-emerald-700" },
  { colorClass: "bg-pink-600", labelClasses: "text-pink-700" },
  { colorClass: "bg-indigo-600", labelClasses: "text-indigo-700" },
  { colorClass: "bg-cyan-600", labelClasses: "text-cyan-700" },
];

export default function FeedbackCategories() {
  const analytics = useAppSeletor((state) => state.admin.analytics);
  const categoryRecords = useAppSeletor((state) => state.admin.categories);
  const feedbacks = useAppSeletor((state) => state.admin.feedbacks);
  const isCategoriesLoading = useAppSeletor((state) => state.admin.isCategoriesLoading);

  const categories = useMemo(() => {
    const countByName = new Map<string, number>();

    (analytics?.category_distribution ?? []).forEach((item) => {
      const name = item.category__name?.trim() || "Uncategorized";
      countByName.set(name.toLowerCase(), item.count);
    });

    const feedbackCountsByCatId = new Map<number, number>();
    feedbacks.forEach((fb) => {
      const catId = typeof fb.category === "number" ? fb.category : fb.category?.id;
      if (typeof catId === "number") {
        feedbackCountsByCatId.set(catId, (feedbackCountsByCatId.get(catId) ?? 0) + 1);
      }
    });

    const mergedMap = new Map<string, { name: string; count: number; active: boolean }>();

    categoryRecords.forEach((cat) => {
      const key = cat.name.trim().toLowerCase();
      const distCount = countByName.get(key);
      const count =
        typeof distCount === "number"
          ? distCount
          : typeof cat.feedback_count === "number"
            ? cat.feedback_count
            : feedbackCountsByCatId.get(cat.id) ?? 0;

      mergedMap.set(key, {
        name: cat.name.trim(),
        count,
        active: cat.active,
      });
    });

    (analytics?.category_distribution ?? []).forEach((item) => {
      const name = item.category__name?.trim() || "Uncategorized";
      const key = name.toLowerCase();
      if (!mergedMap.has(key)) {
        mergedMap.set(key, { name, count: item.count, active: true });
      }
    });

    const list = Array.from(mergedMap.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    const total = list.reduce((sum, item) => sum + item.count, 0);

    return list.map((item, index) => {
      const percentage = total === 0 ? 0 : Math.round((item.count / total) * 100);
      const palette = categoryPalette[index % categoryPalette.length];

      return {
        name: item.name,
        count: item.count,
        active: item.active,
        percentage,
        width: item.count === 0 ? 0 : Math.max(4, percentage),
        colorClass: palette.colorClass,
        labelClasses: palette.labelClasses,
      };
    });
  }, [analytics, categoryRecords, feedbacks]);

  const activeCategoryCount = useMemo(() => {
    if (categoryRecords.length > 0) {
      return categoryRecords.filter((cat) => cat.active).length;
    }
    return categories.length;
  }, [categoryRecords, categories]);

  const topCategory = categories[0];
  const topPercentage = topCategory?.percentage ?? 0;
  const otherPercentage = topCategory && topCategory.count > 0 ? Math.max(100 - topPercentage, 0) : 0;
  const isLoaded = analytics !== null || categoryRecords.length > 0 || !isCategoriesLoading;

  const categoryStats = [
    {
      label: "Active Categories",
      value: isLoaded ? String(activeCategoryCount).padStart(2, "0") : "—",
      wrapperClasses: "w-1/2 px-1 pb-2 sm:w-1/3",
      cardClasses: "bg-blue-50",
      valueClasses: "text-blue-700",
    },
    {
      label: "Top Category",
      value: isLoaded ? `${topPercentage}%` : "—",
      wrapperClasses: "w-1/2 px-1 pb-2 sm:w-1/3",
      cardClasses: "bg-emerald-50",
      valueClasses: "text-emerald-700",
    },
    {
      label: "Other Categories",
      value: isLoaded ? `${otherPercentage}%` : "—",
      wrapperClasses: "w-full px-1 pb-2 sm:w-1/3",
      cardClasses: "bg-purple-50",
      valueClasses: "text-purple-700",
    },
  ];

  return (
    <div id="categories" className="w-full min-w-0 px-2 pb-4 lg:w-1/2">
      <article className="h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:shadow-md sm:p-6 lg:p-7">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold">Feedback Categories</h3>
            <p className="mt-1 text-sm text-slate-500">Distribution of customer feedback</p>
          </div>

          <Link
            href="/admin/categories"
            className="rounded-lg bg-blue-50 p-3 text-blue-600 transition hover:bg-blue-100"
            title="Manage Categories"
            aria-label="Manage Categories">
            <i className="fa-solid fa-layer-group"></i>
          </Link>
        </div>

        <div className="-mx-1 mb-6 flex flex-wrap">
          {categoryStats.map((stat) => (
            <div key={stat.label} className={stat.wrapperClasses}>
              <div className={`rounded-xl p-3 ${stat.cardClasses}`}>
                <p className="text-xs text-slate-500">{stat.label}</p>
                <h4 className={`mt-1 text-xl font-bold ${stat.valueClasses}`}>{stat.value}</h4>
              </div>
            </div>
          ))}
        </div>

        {categories.length === 0 ? (
          <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            {isLoaded ? "No category data available yet." : "Loading categories..."}
          </p>
        ) : (
          <div className="max-h-72 space-y-5 overflow-y-auto pr-1">
            {categories.map((category) => (
              <div key={category.name}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    {category.name}
                    {!category.active && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                        Inactive
                      </span>
                    )}
                  </span>
                  <b className={`text-xs ${category.labelClasses}`}>
                    {category.percentage}%
                    <span className="ml-2 font-normal text-slate-400">
                      {formatNumber(category.count)}
                    </span>
                  </b>
                </div>
                <ProgressBar width={category.width} colorClass={category.colorClass} />
              </div>
            ))}
          </div>
        )}

        <p className="mt-7 border-t border-slate-100 pt-4 text-xs text-slate-400">
          <i className="fa-solid fa-circle-info mr-1"></i>
          Category percentages represent total feedback distribution
        </p>
      </article>
    </div>
  );
}
