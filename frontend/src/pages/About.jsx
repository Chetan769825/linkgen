import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { ShieldCheck, Zap, QrCode, Link2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-violet-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-16">
        <div className="rounded-[2rem] border border-violet-100 bg-white p-8 shadow-xl shadow-violet-50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none md:p-12">
          <h1 className="text-4xl font-black text-slate-950 dark:text-white md:text-5xl">
            About DocShare
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            DocShare is a modern file sharing platform where users can upload
            documents, generate secure links, create QR codes and share files
            instantly from one clean dashboard.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Secure Sharing", ShieldCheck],
              ["Fast Uploads", Zap],
              ["QR Access", QrCode],
              ["Instant Links", Link2],
            ].map(([title, Icon]) => (
              <div
                key={title}
                className="rounded-3xl border border-violet-100 bg-violet-50 p-6 dark:border-slate-700 dark:bg-slate-950"
              >
                <Icon size={34} className="text-violet-600" />
                <h3 className="mt-4 font-black text-slate-950 dark:text-white">
                  {title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}