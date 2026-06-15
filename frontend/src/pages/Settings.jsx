import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import ThemeToggle from "../components/ui/ThemeToggle";

export default function Settings() {
  return (
    <DashboardLayout>
      <DashboardTopbar
        title="Settings"
        description="Manage your profile, theme and account preferences."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-violet-100 bg-white p-6 shadow-lg shadow-violet-50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <h3 className="text-xl font-black text-slate-950 dark:text-white">
            Profile Settings
          </h3>

          <div className="mt-5 space-y-4">
            <input
              placeholder="Full Name"
              className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-4 outline-none dark:border-slate-700 dark:text-white"
            />
            <input
              placeholder="Email Address"
              className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-4 outline-none dark:border-slate-700 dark:text-white"
            />
            <button className="rounded-2xl bg-violet-600 px-6 py-4 font-black text-white">
              Save Changes
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-violet-100 bg-white p-6 shadow-lg shadow-violet-50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <h3 className="text-xl font-black text-slate-950 dark:text-white">
            Appearance
          </h3>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Switch between light and dark mode.
          </p>

          <div className="mt-5">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}