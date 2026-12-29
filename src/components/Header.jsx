import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/statistics", label: "Statistics" },
  { to: "/appliedJobs", label: "Applied Jobs" },
  { to: "/blog", label: "Blog" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const handleStartApplying = (event) => {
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

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-purple-600 font-extrabold transition-colors"
      : "text-gray-700 hover:text-purple-600 font-semibold transition-colors";

  return (
    <header className="bg-purple-50 border-b border-purple-100/70">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-5 lg:py-7">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="font-extrabold text-2xl sm:text-3xl tracking-tight text-gray-900 hover:text-purple-700 transition-colors"
          >
            Talent<span className="text-purple-600">Hub</span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8 text-base"
          >
            {navItems.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={navLinkClass}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              to="/#featured-jobs"
              onClick={handleStartApplying}
              className="inline-flex items-center justify-center font-bold text-base text-white bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg transition-colors shadow-xs"
            >
              Start Applying
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:bg-purple-100 transition-colors"
          >
            {menuOpen ? (
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="lg:hidden mt-4 pt-4 border-t border-purple-200/70 flex flex-col gap-3 text-base"
          >
            {navItems.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg ${
                    isActive
                      ? "bg-purple-100 text-purple-700 font-extrabold"
                      : "text-gray-700 hover:bg-purple-100/70 font-semibold"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/#featured-jobs"
              onClick={handleStartApplying}
              className="mt-2 inline-flex items-center justify-center font-bold text-base text-white bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-lg transition-colors"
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
