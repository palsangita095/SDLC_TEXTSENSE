const tips = [
  {
    icon: "fa-solid fa-crosshairs",
    title: "Be specific",
    description: "Mention the product, order or feature involved.",
    iconClasses: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: "fa-regular fa-face-smile",
    title: "Capture the emotion",
    description: "Sentiment helps our AI prioritize urgent issues.",
    iconClasses: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: "fa-solid fa-paperclip",
    title: "Add context",
    description: "Screenshots and documents speed up resolution.",
    iconClasses: "bg-amber-50 text-amber-600",
  },
];

export default function InsightsTipsCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
          <i className="fa-regular fa-lightbulb" aria-hidden="true"></i>
        </span>

        <h4 className="text-base font-bold text-slate-900">Insights &amp; Tips</h4>
      </div>

      <ul className="mt-5 space-y-4">
        {tips.map((tip) => (
          <li key={tip.title} className="flex items-start gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm ${tip.iconClasses}`}>
              <i className={tip.icon} aria-hidden="true"></i>
            </span>

            <div>
              <p className="text-sm font-semibold text-slate-800">{tip.title}</p>
              <p className="mt-0.5 text-xs leading-5 text-slate-500">
                {tip.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
