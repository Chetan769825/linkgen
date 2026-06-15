import {
  UploadCloud,
  Globe,
  Mail,
  MessageCircle,
  Share2,
  ArrowRight,
} from "lucide-react";

const productLinks = [
  { label: "Features", to: "/features" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Upload files", to: "/upload" },
  { label: "Pricing", to: "/pricing" },
];

const resourceLinks = [
  { label: "Help Center", to: "/help-center" },
  { label: "Documentation", to: "/docs" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
];

const companyLinks = [
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Careers", to: "/careers" },
  { label: "Blog", to: "/blog" },
];

const socialLinks = [
  { label: "Website", href: "https://example.com", icon: Globe },
  { label: "Email", href: "mailto:hello@docshare.com", icon: Mail },
  { label: "Community", href: "https://example.com/community", icon: MessageCircle },
  { label: "Share", href: "https://example.com/share", icon: Share2 },
];

function FooterLinkGroup({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-tight text-white">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              to={link.to}
              className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40 rounded-md"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mx-auto mb-6 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[28px] border border-slate-800 bg-slate-950 text-white shadow-[0_20px_60px_rgba(15,23,42,0.24)]">
        <div className="grid gap-12 px-6 py-10 sm:px-8 lg:grid-cols-[1.35fr_0.8fr_0.8fr_0.8fr_1.1fr] lg:px-10 lg:py-12">
          <div className="max-w-sm">
            <a
              to="/"
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-teal-500/20 bg-teal-500/10 text-teal-300">
                <UploadCloud size={20} strokeWidth={2.2} />
              </div>

              <div>
                <p className="text-base font-semibold tracking-tight text-white">
                  DocShare
                </p>
                <p className="text-xs text-slate-400">
                  Simple, secure document sharing
                </p>
              </div>
            </a>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              DocShare helps teams upload, organize, and share documents without
              the usual clutter. Built for everyday workflows, with security and
              simplicity at the center.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-teal-500/30 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <FooterLinkGroup title="Product" links={productLinks} />
          <FooterLinkGroup title="Resources" links={resourceLinks} />
          <FooterLinkGroup title="Company" links={companyLinks} />

          <div>
            <h3 className="text-sm font-semibold tracking-tight text-white">
              Stay updated
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-300">
              Get occasional product updates, launch notes, and practical tips.
              No spam, just useful emails.
            </p>

            <form className="mt-5 space-y-3">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-2">
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/50"
              >
                Subscribe
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              By subscribing, you agree to receive product emails from DocShare.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 px-6 py-4 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 DocShare. All rights reserved.</p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                to="/privacy"
                className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40 rounded-md"
              >
                Privacy
              </a>
              <a
                to="/terms"
                className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40 rounded-md"
              >
                Terms
              </a>
              <a
                to="/contact"
                className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40 rounded-md"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}