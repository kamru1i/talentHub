import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Bars3Icon,
  MoonIcon,
  PlusIcon,
  SunIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "../hooks/useTheme";
import { useJobs } from "../hooks/useJobs";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/analytics", label: "Analytics" },
  { to: "/appliedJobs", label: "Applied Jobs" },
  { to: "/blog", label: "Blog" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { applications, openPostModal } = useJobs();

  const appliedCount = Object.keys(applications).length;

  const handleStartApplying = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (location.pathname === "/") {
      event.preventDefault();
      const target = document.getElementById("featured-jobs");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", "/#featured-jobs");
      }
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-purple-600 dark:text-purple-400 font-extrabold transition-colors inline-flex items-center gap-1.5"
      : "text-gray-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 font-semibold transition-colors inline-flex items-center gap-1.5";

  return (
    <header className="sticky top-0 z-40 bg-purple-50/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-purple-100/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4 lg:py-5">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2.5 font-extrabold text-2xl sm:text-3xl tracking-tight text-gray-900 dark:text-white hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-white text-lg font-extrabold shadow-xs">
              T
            </span>
            <span>
              Talent
              <span className="text-purple-600 dark:text-purple-400">Hub</span>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 text-base"
          >
            {navItems.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={navLinkClass}>
                <span>{label}</span>
                {to === "/appliedJobs" && appliedCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-purple-600 text-white text-xs font-bold">
                    {appliedCount}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="p-2.5 rounded-lg border border-purple-200/80 dark:border-slate-700 bg-white/80 dark:bg-slate-900 text-gray-700 dark:text-slate-200 hover:bg-purple-100/70 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <MoonIcon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={openPostModal}
              className="inline-flex items-center gap-1.5 font-bold text-sm text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-700 bg-white/80 dark:bg-slate-900 hover:bg-purple-100/70 dark:hover:bg-slate-800 px-4 py-2.5 rounded-lg transition-colors"
            >
              <PlusIcon className="h-4 w-4" aria-hidden="true" />
              Post a Job
            </button>

            <Link
              to="/#featured-jobs"
              onClick={handleStartApplying}
              className="inline-flex items-center justify-center font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 px-5 py-2.5 rounded-lg transition-colors shadow-xs"
            >
              Start Applying
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="p-2 rounded-lg border border-purple-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900 text-gray-700 dark:text-slate-200"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <MoonIcon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 dark:text-slate-200 hover:bg-purple-100 dark:hover:bg-slate-800 transition-colors"
            >
              {menuOpen ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="lg:hidden mt-4 pt-4 border-t border-purple-200/70 dark:border-slate-800 flex flex-col gap-2 text-base"
          >
            {navItems.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg flex items-center justify-between ${
                    isActive
                      ? "bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-extrabold"
                      : "text-gray-700 dark:text-slate-300 hover:bg-purple-100/70 dark:hover:bg-slate-800 font-semibold"
                  }`
                }
              >
                <span>{label}</span>
                {to === "/appliedJobs" && appliedCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-purple-600 text-white text-xs font-bold">
                    {appliedCount}
                  </span>
                )}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openPostModal();
              }}
              className="mt-2 inline-flex items-center justify-center gap-1.5 font-bold text-sm text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-700 bg-white dark:bg-slate-900 px-5 py-3 rounded-lg"
            >
              <PlusIcon className="h-4 w-4" aria-hidden="true" />
              Post a Job
            </button>

            <Link
              to="/#featured-jobs"
              onClick={handleStartApplying}
              className="inline-flex items-center justify-center font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-lg transition-colors"
            >
              Start Applying
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
