import { NavLink } from "react-router-dom";
import {
  UploadCloud,
  LayoutDashboard,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react";

const primaryLinks = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Upload file", path: "/upload", icon: UploadCloud },
  { label: "Recent files", path: "/recent-files", icon: FileText },
];

const secondaryLinks = [
  { label: "Settings", path: "/settings", icon: Settings },
  { label: "Help & support", path: "/help", icon: HelpCircle },
];

export default function Sidebar() {
  const baseLinkClass =
    "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30";

  const getLinkClass = ({ isActive }) =>
    [
      baseLinkClass,
      isActive
        ? "bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white",
    ].join(" ");

  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 lg:flex lg:flex-col">
      <div className="flex h-full flex-col px-5 py-6">
        <NavLink
          to="/"
          className="rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-teal-100 bg-teal-50 text-teal-700 dark:border-teal-900/40 dark:bg-teal-950/40 dark:text-teal-300">
              <UploadCloud size={20} strokeWidth={2.2} />
            </div>

            <div>
              <h2 className="text-sm font-semibold tracking-tight text-slate-950 dark:text-white">
                DocShare
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Document workspace
              </p>
            </div>
          </div>
        </NavLink>

        <div className="mt-8">
          <p className="px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
            Main
          </p>

          <nav aria-label="Primary" className="mt-3 space-y-1.5">
            {primaryLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink key={item.label} to={item.path} className={getLinkClass}>
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? "border-teal-200 bg-teal-100 text-teal-700 dark:border-teal-900/50 dark:bg-teal-900/40 dark:text-teal-300"
                            : "border-slate-200 bg-white text-slate-500 group-hover:border-slate-300 group-hover:text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:group-hover:border-slate-600 dark:group-hover:text-slate-200"
                        }`}
                      >
                        <Icon size={17} />
                      </span>

                      <span className="flex-1">{item.label}</span>

                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-8">
          <p className="px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
            Support
          </p>

          <nav aria-label="Secondary" className="mt-3 space-y-1.5">
            {secondaryLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink key={item.label} to={item.path} className={getLinkClass}>
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? "border-teal-200 bg-teal-100 text-teal-700 dark:border-teal-900/50 dark:bg-teal-900/40 dark:text-teal-300"
                            : "border-slate-200 bg-white text-slate-500 group-hover:border-slate-300 group-hover:text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:group-hover:border-slate-600 dark:group-hover:text-slate-200"
                        }`}
                      >
                        <Icon size={17} />
                      </span>

                      <span className="flex-1">{item.label}</span>

                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto pt-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Signed in workspace
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
              Personal account
            </p>
          </div>

          <NavLink
            to="/login"
            className="mt-3 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30 dark:text-red-400 dark:hover:bg-red-950/20"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 bg-white text-red-500 dark:border-red-900/60 dark:bg-slate-900 dark:text-red-400">
              <LogOut size={17} />
            </span>
            <span>Log out</span>
          </NavLink>
        </div>
      </div>
    </aside>
  );
}