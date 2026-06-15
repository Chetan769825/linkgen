import {
  ArrowRight,
  FileText,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { motion } from "framer-motion";
import HeroIllustration from "./HeroIllustration";

export default function Hero() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-slate-600 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:p-8 xl:p-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex h-full flex-col justify-center"
            >
              <h1 className="max-w-2xl text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[58px] lg:leading-[1.03]">
                Share the file. Control the access.
              </h1>

              <div className="mb-3 mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Secure document sharing for everyday work
              </div>

              <p className="mt-3 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                Upload documents, create a clean share link, generate a QR code,
                and keep shared files organized from one simple dashboard.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#dashboard"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-black text-white hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-300 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  <UploadCloud size={18} />
                  Upload file
                </a>

                <a
                  href="#dashboard"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-black text-slate-900 hover:border-emerald-500 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                >
                  Open dashboard
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="mb-3 flex items-center gap-2 text-sm font-black text-slate-950 dark:text-white">
                    <ShieldCheck size={17} className="text-emerald-600" />
                    Private until shared
                  </div>

                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                    Files stay controlled until you generate and send a share
                    link or QR code.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="mb-3 flex items-center gap-2 text-sm font-black text-slate-950 dark:text-white">
                    <FileText size={17} className="text-emerald-600" />
                    Built for common files
                  </div>

                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                    Works with PDF, DOCX, XLSX, ZIP, images, presentations, and
                    more.
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="lg:pl-2">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}