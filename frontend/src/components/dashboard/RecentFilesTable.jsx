import { Download, Link2, QrCode, Trash2, FileText } from "lucide-react";
import { files } from "../../data/mockData";

const actionBaseClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30";

export default function RecentFilesTable() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
            Recent files
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Review the latest uploaded documents, sharing activity, and quick actions.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          View all files
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-separate border-spacing-0" aria-label="Recent files">
          <thead>
            <tr className="text-left">
              <th
                scope="col"
                className="border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-slate-800 dark:text-slate-400"
              >
                File
              </th>
              <th
                scope="col"
                className="border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-slate-800 dark:text-slate-400"
              >
                Type
              </th>
              <th
                scope="col"
                className="border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-slate-800 dark:text-slate-400"
              >
                Size
              </th>
              <th
                scope="col"
                className="border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-slate-800 dark:text-slate-400"
              >
                Uploaded
              </th>
              <th
                scope="col"
                className="border-b border-slate-200 px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-slate-800 dark:text-slate-400"
              >
                Downloads
              </th>
              <th
                scope="col"
                className="border-b border-slate-200 px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-slate-800 dark:text-slate-400"
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {files.map((file) => (
              <tr
                key={file.name}
                className="group transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
              >
                <td className="border-b border-slate-100 px-4 py-4 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <FileText size={18} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                        {file.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Ready to share
                      </p>
                    </div>
                  </div>
                </td>

                <td className="border-b border-slate-100 px-4 py-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {file.type}
                  </span>
                </td>

                <td className="border-b border-slate-100 px-4 py-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  {file.size}
                </td>

                <td className="border-b border-slate-100 px-4 py-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  {file.date}
                </td>

                <td className="border-b border-slate-100 px-4 py-4 text-right text-sm font-medium tabular-nums text-slate-800 dark:border-slate-800 dark:text-slate-100">
                  {file.downloads}
                </td>

                <td className="border-b border-slate-100 px-4 py-4 dark:border-slate-800">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      aria-label={`Download ${file.name}`}
                      title={`Download ${file.name}`}
                      className={`${actionBaseClass} border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white`}
                    >
                      <Download size={15} />
                    </button>

                    <button
                      type="button"
                      aria-label={`Copy link for ${file.name}`}
                      title={`Copy link for ${file.name}`}
                      className={`${actionBaseClass} border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-900 dark:hover:bg-teal-950/30 dark:hover:text-teal-300`}
                    >
                      <Link2 size={15} />
                    </button>

                    <button
                      type="button"
                      aria-label={`Show QR code for ${file.name}`}
                      title={`Show QR code for ${file.name}`}
                      className={`${actionBaseClass} border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white`}
                    >
                      <QrCode size={15} />
                    </button>

                    <button
                      type="button"
                      aria-label={`Delete ${file.name}`}
                      title={`Delete ${file.name}`}
                      className={`${actionBaseClass} border-red-200 bg-white text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-900/60 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-950/30`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}