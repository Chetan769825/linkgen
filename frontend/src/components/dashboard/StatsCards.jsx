import { stats } from "../../data/mockData";

export default function StatsCards() {
  return (
    <section className="mb-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          const change = item.change || "Updated today";
          const note = item.note || "Latest activity across your workspace";
          const changeType = item.changeType || "neutral";

          const changeStyles =
            changeType === "positive"
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300"
              : changeType === "negative"
              ? "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-300"
              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";

          return (
            <article
              key={item.label}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>

                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
                    {item.value}
                  </h2>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${changeStyles}`}
                    >
                      {change}
                    </span>

                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {note}
                    </span>
                  </div>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-teal-100 bg-teal-50 text-teal-700 dark:border-teal-900/40 dark:bg-teal-950/40 dark:text-teal-300">
                  <Icon size={20} strokeWidth={2.2} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}