import { NavLink } from "react-router-dom";
import { LayoutDashboard, UploadCloud, FileText, Settings } from "lucide-react";
import Sidebar from "./Sidebar";

const mobileLinks = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Upload", path: "/upload", icon: UploadCloud },
  { label: "Files", path: "/recent-files", icon: FileText },
  { label: "Settings", path: "/settings", icon: Settings },
];

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-violet-50 dark:bg-slate-950 lg:flex">
      <Sidebar />

      <main className="flex-1 p-4 pb-24 sm:p-6 lg:p-8">{children}</main>

      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-violet-100 bg-white dark:border-slate-800 dark:bg-slate-950 lg:hidden">
        {mobileLinks.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 py-3 text-xs font-bold ${
                  isActive
                    ? "text-violet-600 dark:text-violet-400"
                    : "text-slate-500 dark:text-slate-400"
                }`
              }
            >
              <Icon size={20} />
              {item.label}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}