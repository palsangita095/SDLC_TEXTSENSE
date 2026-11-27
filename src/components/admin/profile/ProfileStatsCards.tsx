export interface ProfileStatSummary {
  total: number;
  positive: number;
  neutral: number;
  negative: number;
  positivePct: number;
  neutralPct: number;
  negativePct: number;
}

export default function ProfileStatsCards({ stats }: { stats: ProfileStatSummary }) {
  const cards = [
    {
      id: "total",
      label: "Total Feedback",
      value: String(stats.total),
      extra: "",
      extraClasses: "",
      icon: "fa-regular fa-comment-dots",
      iconWrapClasses: "bg-[#EEF2FF] text-[#4338CA]",
      trend: "Live count",
      trendClasses: "bg-[#ECFDF3] text-[#15803D]",
      trendIcon: "fa-solid fa-chart-simple",
      stroke: "#4338CA",
      fill: "rgba(67,56,202,0.08)",
      linePath: "M2 28 C20 26 30 22 45 20 C60 18 75 12 94 6",
      areaPath: "M2 28 C20 26 30 22 45 20 C60 18 75 12 94 6 V40 H2 Z",
    },
    {
      id: "positive",
      label: "Positive Feedback",
      value: String(stats.positive),
      extra: `(${stats.positivePct}%)`,
      extraClasses: "text-[#16A34A]",
      icon: "fa-regular fa-face-smile",
      iconWrapClasses: "bg-[#ECFDF3] text-[#16A34A]",
      trend: `${stats.positivePct}%`,
      trendClasses: "bg-[#ECFDF3] text-[#15803D]",
      trendIcon: "fa-solid fa-arrow-up",
      stroke: "#16A34A",
      fill: "rgba(22,163,74,0.08)",
      linePath: "M2 30 C20 28 32 23 48 20 C65 17 78 11 94 7",
      areaPath: "M2 30 C20 28 32 23 48 20 C65 17 78 11 94 7 V40 H2 Z",
    },
    {
      id: "neutral",
      label: "Neutral Feedback",
      value: String(stats.neutral),
      extra: `(${stats.neutralPct}%)`,
      extraClasses: "text-[#64748B]",
      icon: "fa-regular fa-face-meh",
      iconWrapClasses: "bg-[#F1F5F9] text-[#64748B]",
      trend: `${stats.neutralPct}%`,
      trendClasses: "bg-[#F1F5F9] text-[#64748B]",
      trendIcon: "fa-solid fa-minus",
      stroke: "#64748B",
      fill: "rgba(100,116,139,0.08)",
      linePath: "M2 22 C18 21 34 23 50 22 C68 20 80 22 94 21",
      areaPath: "M2 22 C18 21 34 23 50 22 C68 20 80 22 94 21 V40 H2 Z",
    },
    {
      id: "negative",
      label: "Negative Feedback",
      value: String(stats.negative),
      extra: `(${stats.negativePct}%)`,
      extraClasses: "text-[#DC2626]",
      icon: "fa-regular fa-face-frown",
      iconWrapClasses: "bg-[#FEF2F2] text-[#DC2626]",
      trend: `${stats.negativePct}%`,
      trendClasses: "bg-[#FEF2F2] text-[#DC2626]",
      trendIcon: "fa-solid fa-arrow-down",
      stroke: "#DC2626",
      fill: "rgba(220,38,38,0.08)",
      linePath: "M2 14 C22 16 36 20 52 24 C70 28 82 30 94 31",
      areaPath: "M2 14 C22 16 36 20 52 24 C70 28 82 30 94 31 V40 H2 Z",
    },
  ];

  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((stat) => (
        <article
          key={stat.id}
          className="flex h-full flex-col rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between gap-3">
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg ${stat.iconWrapClasses}`}>
              <i className={stat.icon}></i>
            </span>

            <span
              className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ${stat.trendClasses}`}>
              <i className={`${stat.trendIcon} mr-1`}></i>
              {stat.trend}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-end gap-1.5">
            <p className="text-4xl font-bold leading-none text-[#0F172A]">
              {stat.value}
            </p>

            {stat.extra && (
              <span className={`pb-0.5 text-base font-semibold ${stat.extraClasses}`}>
                {stat.extra}
              </span>
            )}
          </div>

          <p className="mt-2 text-sm leading-5 text-[#64748B] sm:text-base">
            {stat.label}
          </p>

          <div className="mt-auto pt-4">
            <svg
              className="h-9 w-full"
              viewBox="0 0 96 40"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true">
              <path d={stat.areaPath} fill={stat.fill} />
              <path
                d={stat.linePath}
                stroke={stat.stroke}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </article>
      ))}
    </div>
  );
}
