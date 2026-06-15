import { Search, Bell, User, ChevronDown } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";

export default function DashboardTopbar({ title, description }) {
  return (
    <header className="mb-6 rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:px-5 lg:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Dashboard
          </p>

          <h1 className="mt-1 truncate text-2xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-3xl">
            {title}
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-end">
          <form
            role="search"
            className="flex min-h-[44px] items-center rounded-2xl border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-950"
          >
            <label htmlFor="dashboard-search" className="sr-only">
              Search files
            </label>

            <Search size={16} className="shrink-0 text-slate-400" />

            <input
              id="dashboard-search"
              type="search"
              placeholder="Search files, folders, or people"
              className="w-full min-w-0 bg-transparent px-2 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-white sm:w-56 lg:w-64"
            />

            <button
              type="submit"
              className="ml-2 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:text-slate-400 dark:hover:text-white"
            >
              Search
            </button>
          </form>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              aria-label="View notifications"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Bell size={18} />
              <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-teal-500" />
            </button>

            <button
              type="button"
              aria-label="Open account menu"
              className="inline-flex min-h-[44px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">
                <User size={16} />
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  Your account
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage profile
                </p>
              </div>

              <ChevronDown
                size={16}
                className="hidden text-slate-400 sm:block"
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}