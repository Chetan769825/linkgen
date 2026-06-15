import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Link2,
  LockKeyhole,
  QrCode,
  Share2,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";

const stats = [
  {
    label: "Files uploaded",
    value: "248",
    note: "+18 this week",
    icon: FileText,
  },
  {
    label: "Secure links",
    value: "132",
    note: "24 active",
    icon: Link2,
  },
  {
    label: "QR scans",
    value: "1.4k",
    note: "+12% activity",
    icon: QrCode,
  },
  {
    label: "Downloads",
    value: "3.8k",
    note: "Live tracking",
    icon: Download,
  },
];

const recentFiles = [
  {
    name: "Project_Report.pdf",
    type: "PDF",
    size: "2.45 MB",
    status: "Shared",
    downloads: 42,
  },
  {
    name: "Client_Brief.docx",
    type: "DOCX",
    size: "1.12 MB",
    status: "Shared",
    downloads: 18,
  },
  {
    name: "Brand_Assets.zip",
    type: "ZIP",
    size: "18.4 MB",
    status: "Private",
    downloads: 0,
  },
];

const quickActions = [
  {
    label: "Generate link",
    icon: Link2,
    active: true,
  },
  {
    label: "QR code",
    icon: QrCode,
  },
  {
    label: "Share",
    icon: Share2,
  },
  {
    label: "Copy link",
    icon: Copy,
  },
];

function StatsGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                  {item.label}
                </p>

                <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                  {item.value}
                </h3>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Icon size={18} />
              </div>
            </div>

            <p className="mt-3 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {item.note}
            </p>
          </motion.article>
        );
      })}
    </div>
  );
}

function UploadPanel() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-black tracking-tight text-slate-950 dark:text-white">
            Upload and share
          </h3>

          <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Add a file and create secure sharing options.
          </p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
          <UploadCloud size={20} />
        </div>
      </div>

      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950/60">
        <label
          htmlFor="preview-file-upload"
          className="flex min-h-[170px] cursor-pointer flex-col items-center justify-center rounded-2xl px-4 text-center transition hover:bg-white dark:hover:bg-slate-900"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
            <UploadCloud size={26} />
          </div>

          <h4 className="mt-4 text-base font-black text-slate-950 dark:text-white">
            Drop file here
          </h4>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            PDF, DOCX, XLSX, PPT, ZIP, PNG, JPG, MP4 up to 50 MB.
          </p>

          <span className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-black text-white transition hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400">
            Browse files
          </span>
        </label>

        <input id="preview-file-upload" type="file" className="sr-only" />
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-600 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300">
            <FileText size={20} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-sm font-black text-slate-950 dark:text-white">
                Project_Report.pdf
              </p>

              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                <CheckCircle2 size={13} />
                Uploaded
              </span>
            </div>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              2.45 MB · Ready to share
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {quickActions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-black transition ${
                  item.active
                    ? "bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-900 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-300"
                }`}
              >
                <Icon size={15} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RecentFilesPanel() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-black tracking-tight text-slate-950 dark:text-white">
            Recent files
          </h3>

          <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Latest uploads and sharing status.
          </p>
        </div>

        <a
          href="#dashboard"
          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-black text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          View all
          <ArrowRight size={14} />
        </a>
      </div>

      <div className="space-y-3">
        {recentFiles.map((file) => (
          <div
            key={file.name}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                <FileText size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-black text-slate-950 dark:text-white">
                  {file.name}
                </p>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {file.type} · {file.size}
                </p>
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-black ${
                  file.status === "Shared"
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {file.status}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {file.downloads} downloads
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label={`Download ${file.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  <Download size={14} />
                </button>

                <button
                  type="button"
                  aria-label={`Copy link for ${file.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  <Link2 size={14} />
                </button>

                <button
                  type="button"
                  aria-label={`Show QR code for ${file.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  <QrCode size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardShell() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="min-w-0 rounded-[28px] border border-slate-200 bg-slate-50 p-3 shadow-inner dark:border-slate-800 dark:bg-slate-950/70 sm:p-4"
    >
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Dashboard
            </p>

            <h3 className="mt-3 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
              File sharing workspace
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
              Upload, secure, share, and track files from one clean dashboard.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            <LockKeyhole size={14} />
            Private by default
          </div>
        </div>
      </div>

      <div className="mt-4">
        <StatsGrid />
      </div>

      <div className="mt-4 grid min-w-0 gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <UploadPanel />
        <RecentFilesPanel />
      </div>
    </motion.div>
  );
}

export default function DashboardPreview() {
  return (
    <section className="px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white/90 shadow-[0_22px_80px_rgba(15,23,42,0.08)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/88 dark:shadow-none">
          <div className="grid min-w-0 gap-8 p-5 sm:p-6 lg:grid-cols-[0.82fr_1.18fr] lg:p-8">
            <div className="min-w-0">
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Dashboard preview
              </p>

              <h2 className="mt-4 max-w-xl text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                A clean workspace for uploads, links, QR codes, and activity.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                This homepage section shows only the important dashboard parts:
                upload status, secure sharing actions, recent files, and simple
                tracking.
              </p>

              <div className="mt-7 grid gap-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300">
                      <ShieldCheck size={18} />
                    </div>

                    <div>
                      <p className="text-sm font-black text-slate-950 dark:text-white">
                        Secure-first dashboard
                      </p>

                      <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        Files stay private until users create a link, QR code,
                        or share action.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300">
                      <BarChart3 size={18} />
                    </div>

                    <div>
                      <p className="text-sm font-black text-slate-950 dark:text-white">
                        Built for daily file work
                      </p>

                      <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        Upload, review recent files, and manage download
                        activity without clutter.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#dashboard"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                  >
                    View dashboard
                    <ArrowRight size={18} />
                  </a>

                  <a
                    href="#dashboard"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-black text-slate-900 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-emerald-800 dark:hover:bg-slate-800"
                  >
                    <UploadCloud size={18} />
                    Upload file
                  </a>
                </div>
              </div>
            </div>

            <DashboardShell />
          </div>
        </div>
      </div>
    </section>
  );
}