import { useState } from "react";
import {
  UploadCloud,
  Link2,
  QrCode,
  Share2,
  FileText,
  FileImage,
  FileArchive,
  FileSpreadsheet,
  FileType,
  CheckCircle2,
  Copy,
  Download,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const fileItems = [
  {
    label: "PDF",
    name: "Project_Report.pdf",
    size: "2.4 MB",
    icon: FileText,
    color: "bg-red-500",
  },
  {
    label: "DOCX",
    name: "Client_Brief.docx",
    size: "1.1 MB",
    icon: FileType,
    color: "bg-blue-500",
  },
  {
    label: "XLSX",
    name: "Sales_Data.xlsx",
    size: "3.0 MB",
    icon: FileSpreadsheet,
    color: "bg-green-500",
  },
  {
    label: "PPTX",
    name: "Pitch_Deck.pptx",
    size: "5.6 MB",
    icon: FileText,
    color: "bg-orange-500",
  },
  {
    label: "ZIP",
    name: "Assets.zip",
    size: "12.8 MB",
    icon: FileArchive,
    color: "bg-indigo-500",
  },
  {
    label: "IMG",
    name: "Preview_Image.png",
    size: "870 KB",
    icon: FileImage,
    color: "bg-purple-500",
  },
];

const actionItems = [
  {
    label: "Link",
    title: "Generate link",
    desc: "Create a clean share URL.",
    icon: Link2,
  },
  {
    label: "QR Code",
    title: "Create QR",
    desc: "Scan and open anywhere.",
    icon: QrCode,
  },
  {
    label: "Share",
    title: "Share file",
    desc: "Send through apps or email.",
    icon: Share2,
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 16,
    },
  },
};

export default function HeroIllustration() {
  const [activeFile, setActiveFile] = useState(0);
  const [activeAction, setActiveAction] = useState("Link");

  const selectedFile = fileItems[activeFile];
  const SelectedIcon = selectedFile.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-xl"
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-300 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.10)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.10),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_32%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.16),transparent_34%)]" />

        <div className="relative">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-black text-slate-950 dark:text-white">
                Upload preview
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Select a file to see sharing actions
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Ready
            </div>
          </div>

          <div className="relative min-h-[455px] sm:min-h-[470px]">
            <svg
              className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              viewBox="0 0 560 470"
              fill="none"
            >
              <motion.path
                d="M280 92 C280 130 280 132 280 165"
                stroke="rgb(196 181 253)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.35 }}
              />

              <motion.path
                d="M160 225 C160 260 210 270 240 305"
                stroke="rgb(196 181 253)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.55 }}
              />

              <motion.path
                d="M280 225 C280 260 280 270 280 305"
                stroke="rgb(196 181 253)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.65 }}
              />

              <motion.path
                d="M400 225 C400 260 350 270 320 305"
                stroke="rgb(196 181 253)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.75 }}
              />
            </svg>

            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center"
            >
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-24 w-36 items-center justify-center rounded-3xl bg-slate-950 text-white shadow-xl dark:bg-white dark:text-slate-950"
              >
                <UploadCloud size={50} />
              </motion.div>

              <span className="mt-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                Drop files here
              </span>
            </motion.button>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="absolute left-0 right-0 top-36 grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              {fileItems.map((file, index) => {
                const Icon = file.icon;
                const isActive = activeFile === index;

                return (
                  <motion.button
                    type="button"
                    variants={itemVariants}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.96 }}
                    key={file.name}
                    onClick={() => setActiveFile(index)}
                    className={`group flex min-h-[86px] items-center gap-3 rounded-2xl border bg-white p-3 text-left shadow-sm transition dark:bg-slate-900 ${
                      isActive
                        ? "border-slate-950 ring-4 ring-slate-200 dark:border-white dark:ring-slate-700"
                        : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-500"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${file.color}`}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-black text-slate-900 dark:text-white">
                        {file.label}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {file.size}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            <motion.div
              layout
              
            >
             
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="absolute bottom-0 left-0 right-0 grid grid-cols-3 gap-2"
            >
              {actionItems.map((action) => {
                const Icon = action.icon;
                const isActive = activeAction === action.label;

                return (
                  <motion.button
                    type="button"
                    variants={itemVariants}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    key={action.label}
                    onClick={() => setActiveAction(action.label)}
                    className={`min-h-[78px] rounded-xl border p-2.5 text-left transition ${
                      isActive
                        ? "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40"
                        : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <Icon
                        size={18}
                        className={
                          isActive
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-slate-500 dark:text-slate-400"
                        }
                      />

                      {isActive && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[9px] font-black leading-none text-white"
                        >
                          Active
                        </motion.span>
                      )}
                    </div>

                    <p className="mt-2 text-xs font-black leading-tight text-slate-950 dark:text-white">
                      {action.title}
                    </p>

                    <p className="mt-1 max-h-8 overflow-hidden text-[10px] leading-4 text-slate-500 dark:text-slate-400">
                      {action.desc}
                    </p>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          <div className="mt-5 grid gap-3 border-t border-slate-200 pt-5 dark:border-slate-800 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
              <ShieldCheck size={16} className="text-emerald-600" />
              Private by default
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
              <Copy size={16} className="text-emerald-600" />
              One-click copy
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
              <Download size={16} className="text-emerald-600" />
              QR download ready
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}