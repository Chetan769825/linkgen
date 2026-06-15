import { motion } from "framer-motion";
import {
  Home,
  Star,
  LayoutDashboard,
  Info,
  Mail,
  UploadCloud,
  FileText,
  Link2,
  QrCode,
  Share2,
  Copy,
  Settings,
  CheckCircle,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  FolderOpen,
  LockKeyhole,
} from "lucide-react";

const architectureGroups = [
  {
    title: "Public pages",
    description:
      "Pages that introduce the product and guide visitors toward signup.",
    items: [
      { title: "Home", icon: Home },
      { title: "Features", icon: Star },
      { title: "About", icon: Info },
      { title: "Contact", icon: Mail },
    ],
  },
  {
    title: "User workspace",
    description:
      "Screens where users upload, organize, and manage shared files.",
    items: [
      { title: "Dashboard", icon: LayoutDashboard },
      { title: "Upload file", icon: UploadCloud },
      { title: "Recent files", icon: FileText },
      { title: "Settings", icon: Settings },
    ],
  },
  {
    title: "Sharing tools",
    description:
      "Actions that convert uploaded files into secure delivery options.",
    items: [
      { title: "Generate link", icon: Link2 },
      { title: "Generate QR", icon: QrCode },
      { title: "Share options", icon: Share2 },
      { title: "Copy link", icon: Copy },
    ],
  },
];

const flowSteps = [
  {
    title: "Upload file",
    description:
      "User chooses a document, image, ZIP, spreadsheet, or presentation.",
    icon: UploadCloud,
  },
  {
    title: "Confirm upload",
    description:
      "The app shows file status, size, type, and sharing controls.",
    icon: CheckCircle,
  },
  {
    title: "Create access",
    description:
      "A secure link or QR code is generated for quick sharing.",
    icon: Link2,
  },
  {
    title: "Track activity",
    description:
      "Downloads and file activity stay visible from the dashboard.",
    icon: BarChart3,
  },
];

const productNotes = [
  {
    label: "Main path",
    value: "Upload → Secure → Share",
    icon: UploadCloud,
  },
  {
    label: "Access model",
    value: "Private until shared",
    icon: LockKeyhole,
  },
  {
    label: "Output",
    value: "Link, QR, Share",
    icon: Share2,
  },
];

const userBenefits = [
  "No confusing attachment limits",
  "Cleaner sharing for clients and teams",
  "One dashboard for links and files",
  "Simple enough for non-technical users",
];

export default function FlowArchitecture() {
  return (
    <section className="px-4 pb-14 pt-6 sm:px-6 sm:pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white/90 shadow-[0_18px_60px_rgba(15,23,42,0.07)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/88 dark:shadow-none">
          <div className="p-5 sm:p-6 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Product flow
                </p>

                <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                  A clear file-sharing flow from upload to delivery.
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  LinkGen is structured around one natural workflow. The user
                  uploads a file, creates controlled access, shares it through a
                  link or QR code, and checks activity later from the dashboard.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {productNotes.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300">
                        <Icon size={17} />
                      </div>

                      <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                        {item.label}
                      </p>

                      <p className="mt-1 text-sm font-black text-slate-950 dark:text-white">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mt-8 rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_18px_50px_rgba(15,23,42,0.14)] dark:border-slate-700 dark:bg-slate-950 sm:p-6 lg:p-7"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
 
              </div>

              <div className="mx-auto mt-8 max-w-3xl">
                <div className="space-y-0">
                  {flowSteps.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.35,
                          delay: index * 0.08,
                          ease: "easeOut",
                        }}
                        className="relative"
                      >
                        <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400 text-slate-950">
                            <Icon size={21} strokeWidth={2.3} />
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-black text-white">
                                {item.title}
                              </p>

                              <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-black text-slate-300">
                                Step {index + 1}
                              </span>
                            </div>

                            <p className="mt-1 text-sm leading-6 text-slate-300">
                              {item.description}
                            </p>
                          </div>

                          <div className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-xs font-black text-emerald-300 sm:flex">
                            0{index + 1}
                          </div>
                        </div>

                        {index !== flowSteps.length - 1 && (
                          <div className="flex justify-center py-3">
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              whileInView={{ height: 34, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.35,
                                delay: index * 0.08,
                              }}
                              className="relative w-px bg-white/20"
                            >
                              <motion.div
                                animate={{
                                  y: [0, 22, 0],
                                  opacity: [0.3, 1, 0.3],
                                }}
                                transition={{
                                  duration: 1.8,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                                className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-400"
                              />
                            </motion.div>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-4">
                {userBenefits.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-2xl bg-white/[0.06] p-3 text-sm text-slate-300"
                  >
                    <ShieldCheck
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-300"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="border-t border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/50 sm:p-6 lg:p-8">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                  Interface structure
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                  The screens are grouped by how people use the product: first
                  they discover it, then they work inside the dashboard, then
                  they share files securely.
                </p>
              </div>

              <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                <ShieldCheck size={14} />
                Secure-first layout
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {architectureGroups.map((group, groupIndex) => (
                <motion.article
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.35,
                    delay: groupIndex * 0.08,
                    ease: "easeOut",
                  }}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_16px_45px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800 dark:hover:shadow-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-400">
                        0{groupIndex + 1}
                      </p>

                      <h4 className="mt-2 text-lg font-black text-slate-950 dark:text-white">
                        {group.title}
                      </h4>
                    </div>

                    <ArrowRight
                      size={18}
                      className="mt-1 text-slate-300 dark:text-slate-700"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {group.description}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {group.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300">
                            <Icon size={17} strokeWidth={2.3} />
                          </div>

                          <p className="mt-3 text-xs font-black leading-5 text-slate-800 dark:text-slate-200">
                            {item.title}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}