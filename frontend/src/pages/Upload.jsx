import { QRCodeSVG } from "qrcode.react";
import { Link2, QrCode, Share2, Copy, Download } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import UploadBox from "../components/dashboard/UploadBox";

export default function Upload() {
  return (
    <DashboardLayout>
      <DashboardTopbar
        title="Upload File"
        description="Drag and drop files, then generate links and QR codes."
      />

      <UploadBox />

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-violet-100 bg-white p-6 shadow-lg shadow-violet-50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none lg:col-span-2">
          <h3 className="text-xl font-black text-slate-950 dark:text-white">
            Generated Share Link
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            This is a preview UI. Backend link generation will be added later.
          </p>

          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950 md:flex-row md:items-center md:justify-between">
            <p className="break-all text-sm font-bold text-slate-700 dark:text-slate-300">
              https://docshare.app/file/project-report-demo
            </p>

            <button className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-black text-white">
              <Copy size={17} />
              Copy
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Generate Link", Link2],
              ["Generate QR", QrCode],
              ["Share File", Share2],
              ["Download QR", Download],
            ].map(([label, Icon]) => (
              <button
                key={label}
                className="flex items-center justify-center gap-2 rounded-2xl border border-violet-100 bg-violet-50 px-4 py-4 text-sm font-black text-violet-700 hover:bg-violet-100 dark:border-slate-700 dark:bg-slate-950 dark:text-violet-400"
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-violet-100 bg-white p-6 text-center shadow-lg shadow-violet-50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <h3 className="text-xl font-black text-slate-950 dark:text-white">
            QR Code Preview
          </h3>

          <div className="mx-auto mt-6 flex w-fit rounded-3xl bg-white p-4">
            <QRCodeSVG
              value="https://docshare.app/file/project-report-demo"
              size={190}
            />
          </div>

          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
            Scan this QR code to access the shared document.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}