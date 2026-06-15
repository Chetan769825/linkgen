import { UploadCloud } from "lucide-react";
import ThemeToggle from "../components/ui/ThemeToggle";

export default function Register() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-violet-50 px-5 dark:bg-slate-950">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md rounded-[2rem] border border-violet-100 bg-white p-8 shadow-xl shadow-violet-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white">
            <UploadCloud />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-950 dark:text-white">
              Create Account
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Start sharing documents instantly.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <input
            placeholder="Full Name"
            className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-4 outline-none dark:border-slate-700 dark:text-white"
          />
          <input
            placeholder="Email Address"
            className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-4 outline-none dark:border-slate-700 dark:text-white"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-4 outline-none dark:border-slate-700 dark:text-white"
          />
          <button className="w-full rounded-2xl bg-violet-600 px-6 py-4 font-black text-white hover:bg-violet-700">
            Register
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-black text-violet-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}