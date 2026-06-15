import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";

const contactItems = [
  {
    label: "Email support",
    value: "support@linkgen.app",
    icon: Mail,
  },
  {
    label: "Response time",
    value: "Usually within 24 hours",
    icon: MessageCircle,
  },
  {
    label: "Location",
    value: "Available for teams worldwide",
    icon: MapPin,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="px-4 pb-14 pt-6 sm:px-6 sm:pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white/90 shadow-[0_18px_60px_rgba(15,23,42,0.07)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/88 dark:shadow-none">
          <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
            <div className="flex flex-col justify-between">
              <div>
                <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Contact
                </p>

                <h2 className="mt-4 max-w-xl text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                  Need help setting up secure file sharing?
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  Add a contact section on the homepage so visitors can ask
                  questions, request support, or contact your team without going
                  to a separate page.
                </p>
              </div>

              <div className="mt-7 grid gap-3">
                {contactItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300">
                        <Icon size={18} />
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-black text-slate-950 dark:text-white">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_18px_50px_rgba(15,23,42,0.14)] dark:border-slate-700 dark:bg-slate-950 sm:p-6"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-950">
                    <Send size={22} />
                  </div>

                  <h3 className="mt-5 text-2xl font-black tracking-tight">
                    Send a message
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    This front-page form can later be connected to your backend
                    or email service.
                  </p>
                </div>

                <div className="hidden rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 sm:block">
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-400">
                    Secure
                  </p>
                  <p className="mt-1 text-sm font-black text-emerald-300">
                    Enquiry form
                  </p>
                </div>
              </div>

              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-slate-400">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-slate-400">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-slate-400">
                    Message
                  </label>
                  <textarea
                    rows="5"
                    placeholder="Tell us what you need help with..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
                  />
                </div>

                <button
                  type="button"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-400/30 sm:w-auto"
                >
                  Send message
                  <ArrowRight size={18} />
                </button>
              </form>

              <div className="mt-6 flex items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm text-slate-300">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-emerald-300"
                />
                <p>
                  Form submission is UI-only right now. Later you can connect it
                  with your backend API, EmailJS, Formspree, or Nodemailer.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}