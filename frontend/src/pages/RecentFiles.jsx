import { Search, Filter } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import RecentFilesTable from "../components/dashboard/RecentFilesTable";

export default function RecentFiles() {
  return (
    <DashboardLayout>
      <DashboardTopbar
        title="Recent Files"
        description="View, search, filter, share and delete uploaded files."
      />

      <div className="mb-6 flex flex-col gap-3 rounded-3xl border border-violet-100 bg-white p-4 shadow-lg shadow-violet-50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-3 dark:border-slate-700 md:w-96">
          <Search size={18} className="text-slate-400" />
          <input
            placeholder="Search by file name..."
            className="w-full bg-transparent text-sm outline-none dark:text-white"
          />
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-black text-white">
          <Filter size={17} />
          Filter Files
        </button>
      </div>

      <RecentFilesTable />
    </DashboardLayout>
  );
}