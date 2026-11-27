import { emergingTopics } from "@/data/admin/analyticsOverview";

const toneStyles = {
  danger: {
    badge: "bg-rose-50 text-rose-600",
    change: "text-rose-500",
  },
  success: {
    badge: "bg-emerald-50 text-emerald-600",
    change: "text-emerald-600",
  },
  warning: {
    badge: "bg-amber-50 text-amber-600",
    change: "text-amber-600",
  },
};

export default function EmergingTopicsCard() {
  return (
    <section className="h-full rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#11162F] sm:text-2xl">Emerging Topics</h2>
          <p className="mt-1 text-sm text-slate-500">
            Fastest-growing conversations detected by AI
          </p>
        </div>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#493BD0]">
          <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {emergingTopics.map((topic) => {
          const styles = toneStyles[topic.tone];

          return (
            <div
              key={topic.title}
              className="rounded-[20px] border border-slate-100 bg-[#F8FAFC] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.12em] ${styles.badge}`}>
                  {topic.badge}
                </span>

                <span className={`text-xs font-extrabold ${styles.change}`}>
                  <i className={`${topic.icon} mr-1`} aria-hidden="true"></i>
                  {topic.change}
                </span>
              </div>

              <h4 className="mt-3 text-sm font-bold text-[#11162F]">{topic.title}</h4>
              <p className="mt-1 text-xs leading-5 text-slate-500">{topic.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
