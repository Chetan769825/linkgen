import { useEffect, useState } from "react";
import { UploadCloud, Menu, X } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";

const links = [
  { label: "Home", path: "#home" },
  { label: "Features", path: "#features" },
  { label: "Dashboard", path: "#dashboard" },
  { label: "Flow", path: "#flow" },
  { label: "Contact", path: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const sectionIds = links.map((item) => item.path.replace("#", ""));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (visibleEntry) {
          setActiveSection(`#${visibleEntry.target.id}`);
        }
      },
      {
        root: null,
        threshold: 0.25,
        rootMargin: "-90px 0px -55% 0px",
      }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const navLinkClass = (path) =>
    [
      "relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30",
      activeSection === path
        ? "text-teal-700 dark:text-teal-400"
        : "text-slate-700 hover:text-teal-700 dark:text-slate-300 dark:hover:text-white",
    ].join(" ");

  const mobileNavLinkClass = (path) =>
    [
      "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30",
      activeSection === path
        ? "bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300"
        : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900",
    ].join(" ");

  const handleLinkClick = (path) => {
    setActiveSection(path);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 text-slate-950 shadow-sm backdrop-blur-md dark:border-slate-200 dark:bg-slate-950/88">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => handleLinkClick("#home")}
          className="group flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-100 bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-100 dark:border-white dark:bg-teal-950/90 dark:text-teal-300 dark:group-hover:bg-teal-900/40">
            <UploadCloud size={20} strokeWidth={2.2} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-[22px] font-bold tracking-tight text-slate-950 dark:text-white">
              LinkGen
            </p>
            <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
              Secure document sharing for everyday teams
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-4 md:flex">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.path}
              onClick={() => handleLinkClick(item.path)}
              className={navLinkClass(item.path)}
            >
              <span className="relative">
                {item.label}
                {activeSection === item.path && (
                  <span className="absolute inset-x-0 -bottom-2 h-0.5 rounded-full bg-teal-600 dark:bg-teal-600" />
                )}
              </span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          <a
            href="#contact"
            onClick={() => handleLinkClick("#contact")}
            className="rounded-lg px-3 py-2 text-base font-semibold text-slate-700 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:text-slate-300 dark:hover:text-white"
          >
            Login
          </a>

          <a
            href="#dashboard"
            onClick={() => handleLinkClick("#dashboard")}
            className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/40 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            Get started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900 md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div
            className="fixed inset-0 top-[73px] bg-slate-950/20 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div
            id="mobile-menu"
            className="absolute left-0 right-0 border-t border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-950"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className={mobileNavLinkClass(item.path)}
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <ThemeToggle />

                <div className="flex items-center gap-2">
                  <a
                    href="#contact"
                    onClick={() => handleLinkClick("#contact")}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
                  >
                    Login
                  </a>

                  <a
                    href="#dashboard"
                    onClick={() => handleLinkClick("#dashboard")}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/40 dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    Get started
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}