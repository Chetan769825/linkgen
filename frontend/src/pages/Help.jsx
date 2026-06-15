import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";

const faqs = [
  "How do I upload a file?",
  "How do I generate a shareable link?",
  "Can I generate a QR code?",
  "Can I delete uploaded files?",
  "Can I track file downloads?",
];

export default function Help() {
  return (
    <DashboardLayout>
      <DashboardTopbar
        title="Help & Support"
        description="Find answers to common questions."
      />

      <div className="rounded-3xl border border-violet-100 bg-white p-6 shadow-lg shadow-violet-50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        <h3 className="text-xl font-black text-slate-950 dark:text-white">
          Frequently Asked Questions
        </h3>

        <div className="mt-6 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq}
              className="rounded-2xl border border-slate-200 p-5 dark:border-slate-700"
            >
              <h4 className="font-black text-slate-900 dark:text-white">
                {faq}
              </h4>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                This section is UI only for now. We will connect real support
                content later.
              </p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}