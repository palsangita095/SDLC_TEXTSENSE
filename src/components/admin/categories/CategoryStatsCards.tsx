import type { FeedbackCategory } from "@/data/admin/categories";

interface CategoryStatsCardsProps {
  categories: FeedbackCategory[];
}

interface CategoryStat {
  label: string;
  value: string;
  detail: string;
  icon: string;
  iconClasses: string;
}

export default function CategoryStatsCards({
  categories,
}: CategoryStatsCardsProps) {
  const total = categories.length;
  const active = categories.filter((category) => category.status === "Active").length;
  const inactive = total - active;
  const needsReview = categories.reduce(
    (sum, category) => sum + category.needsReview,
    0,
  );
  const activePercentage = total === 0 ? 0 : Math.round((active / total) * 100);

  const stats: CategoryStat[] = [
    {
      label: "Total Categories",
      value: total.toLocaleString(),
      detail: "Organizing feedback across the workspace",
      icon: "fa-solid fa-layer-group",
      iconClasses: "bg-indigo-50 text-[#4338CA]",
    },
    {
      label: "Active Categories",
      value: active.toLocaleString(),
      detail: `${activePercentage}% of categories are accepting feedback`,
      icon: "fa-solid fa-circle-check",
      iconClasses: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Inactive Categories",
      value: inactive.toLocaleString(),
      detail: "Excluded from new feedback collection",
      icon: "fa-solid fa-circle-pause",
      iconClasses: "bg-slate-100 text-slate-500",
    },
    {
      label: "Needs Review",
      value: needsReview.toLocaleString(),
      detail: "Feedback items awaiting classification",
      icon: "fa-solid fa-clock-rotate-left",
      iconClasses: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <section className="mb-6">
      <div className="-mx-2 flex flex-wrap">
        {stats.map((stat) => (
          <div key={stat.label} className="w-full px-2 sm:w-1/2 xl:w-1/4">
            <article className="mb-4 rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <p className="text-sm text-[#64748B]">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold text-[#111827]">
                    {stat.value}
                  </p>
                </div>

                <div
                  className={`ml-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.iconClasses}`}>
                  <i className={`${stat.icon} text-lg`}></i>
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-[#64748B]">
                {stat.detail}
              </p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
