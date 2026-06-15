import {
  UploadCloud,
  FileText,
  Link2,
  QrCode,
  Share2,
  Copy,
  Trash2,
  CheckCircle2,
} from "lucide-react";

export default function UploadBox() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
          Upload and share
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Add a file, generate a shareable link, and send it securely in a few steps.
        </p>
      </div>

      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-950/60 sm:p-8">
        <label
          htmlFor="file-upload"
          className="flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-[24px] border border-transparent px-6 text-center transition-colors hover:border-teal-200 hover:bg-white dark:hover:border-teal-900/50 dark:hover:bg-slate-900"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-100 bg-teal-50 text-teal-700 dark:border-teal-900/40 dark:bg-teal-950/40 dark:text-teal-300">
            <UploadCloud size={26} strokeWidth={2.2} />
          </div>

          <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Drag files here or choose from your device
          </h3>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">
            Upload documents, spreadsheets, presentations, images, or videos and
            create a shareable link in seconds.
          </p>

          <span className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500">
            Browse files
          </span>

          <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Supported formats: PDF, DOCX, XLSX, PPT, ZIP, PNG, JPG, MP4 · Maximum size: 50 MB
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-400 dark:text-slate-500">
            Files stay private until you share them.
          </p>
        </label>

        <input id="file-upload" type="file" className="sr-only" />
      </div>

      <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70 sm:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-red-100 bg-red-50 text-red-600 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300">
              <FileText size={24} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="truncate text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                  Project_Report.pdf
                </h4>

                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">
                  <CheckCircle2 size={14} />
                  Uploaded
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                2.45 MB · PDF document · Ready to share
              </p>

              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                Uploaded just now. Link access can be copied, shared, or turned into a QR code.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/40 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              <Link2 size={16} />
              Generate link
            </button>

            <button
              type="button"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <QrCode size={16} />
              QR code
            </button>

            <button
              type="button"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Share2 size={16} />
              Share
            </button>

            <button
              type="button"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-900 dark:hover:bg-teal-950/30 dark:hover:text-teal-300"
            >
              <Copy size={16} />
              Copy link
            </button>

            <button
              type="button"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30 dark:border-red-900/60 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-950/30"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}