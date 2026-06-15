import { motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  LockKeyhole,
  MousePointerClick,
  ShieldCheck,
} from "lucide-react";
import { features } from "../../data/mockData";

const extraFeature = {
  title: "Download tracking",
  desc: "See when shared files are accessed so you know what has been received.",
  icon: BarChart3,
};

const workflowSteps = [
  "Choose a file",
  "Create secure link",
  "Share or scan QR",
  "Track downloads",
];

const primaryHighlights = [
  {
    label: "Private links",
    icon: LockKeyhole,
  },
  {
    label: "One-click copy",
    icon: Copy,
  },
  {
    label: "Quick access",
    icon: MousePointerClick,
  },
];

export default function Features() {
  const featureCards = [...features, extraFeature].slice(0, 5);
  const [primaryFeature, ...secondaryFeatures] = featureCards;
  const PrimaryIcon = primaryFeature.icon;

  return (
    <section className="px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[28px] border border-slate-200 bg-slate-300 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.07)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/86 dark:shadow-none sm:p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Product features
              </p>

              <h2 className="mt-4 max-w-xl text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Everything needed to share files clearly and securely.
              </h2>
            </div>

            <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
              DocShare keeps the sharing process practical: upload files, create
              secure links, generate QR codes, and manage shared documents
              without confusing steps or heavy tools.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_18px_50px_rgba(15,23,42,0.14)] dark:border-slate-700 dark:bg-slate-950 lg:col-span-7"
            >
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-emerald-400/20 blur-3xl" />
              <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-950">
                      <PrimaryIcon size={23} strokeWidth={2.2} />
                    </div>

                    <p className="mt-6 text-sm font-semibold text-emerald-300">
                      Core workflow
                    </p>

                    <h3 className="mt-2 max-w-md text-2xl font-black tracking-tight sm:text-3xl">
                      {primaryFeature.title}
                    </h3>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                      {primaryFeature.desc} Designed for real file handoffs
                      between teams, clients, students, and anyone who needs a
                      simple way to open shared documents.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/6 p-4 sm:w-56">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">
                      Today
                    </p>

                    <div className="mt-4 space-y-3">
                      <div>
                        <div className="mb-1 flex items-center justify-between text-xs text-slate-400">
                          <span>Files shared</span>
                          <span>72%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "72%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="h-2 rounded-full bg-emerald-400"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-xl bg-white/8 px-3 py-2 text-xs">
                        <span className="text-slate-300">Links ready</span>
                        <span className="font-black text-white">24</span>
                      </div>

                      <div className="flex items-center justify-between rounded-xl bg-white/8 px-3 py-2 text-xs">
                        <span className="text-slate-300">QR scans</span>
                        <span className="font-black text-white">108</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {primaryHighlights.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-white/10 bg-white/6 p-4"
                      >
                        <Icon size={18} className="text-emerald-300" />
                        <p className="mt-3 text-sm font-black text-white">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 rounded-2xl border border-white/10 bg-white/6 p-4">
                  <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-slate-400">
                    Simple sharing flow
                  </p>

                  <div className="grid gap-3 sm:grid-cols-4">
                    {workflowSteps.map((step, index) => (
                      <div key={step} className="relative">
                        <div className="flex items-center gap-2 rounded-xl bg-white/8 px-3 py-3 text-xs font-bold text-slate-200">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[11px] font-black text-slate-950">
                            {index + 1}
                          </span>
                          {step}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
              {secondaryFeatures.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.06,
                      ease: "easeOut",
                    }}
                    className="group rounded-3xl border border-slate-200 bg-slate-950 p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_16px_45px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950 dark:hover:border-emerald-800 dark:hover:shadow-none"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:group-hover:border-emerald-900 dark:group-hover:bg-emerald-950/50 dark:group-hover:text-emerald-300">
                        <Icon size={20} strokeWidth={2.2} />
                      </div>

                      <CheckCircle2
                        size={18}
                        className="mt-1 text-slate-100 transition group-hover:text-emerald-500 dark:text-slate-700"
                      />
                    </div>

                    <h3 className="mt-5 text-base font-black tracking-tight text-white dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-300 dark:text-slate-300">
                      {item.desc}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                      <span className="text-xs font-bold text-slate-300">
                        Included
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-200 px-2.5 py-1 text-xs font-black text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                        <Clock size={12} />
                        Instant
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <ShieldCheck size={18} />
              </div>

              <div>
                <p className="text-sm font-black text-slate-950 dark:text-white">
                  Built around safer sharing habits
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Clear links, visible actions, and simple access patterns make
                  file sharing easier to manage.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Ready for dashboard integration
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}