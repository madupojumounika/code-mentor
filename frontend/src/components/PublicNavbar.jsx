import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaTerminal, FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const PublicNavbar = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAboutClick = () => {
    setMobileOpen(false);
    navigate("/");
    setTimeout(() => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors ${
      isActive
        ? "text-ember-600 dark:text-ember-400 bg-ember-100/70 dark:bg-ember-900/25"
        : "text-stone-700 dark:text-stone-300 hover:text-ember-600 dark:hover:text-ember-400 hover:bg-cream-200/70 dark:hover:bg-obsidian-800"
    }`;

  return (
    <nav className="w-full sticky top-0 z-50 bg-cream-50/90 dark:bg-obsidian-950/90 backdrop-blur-md border-b border-cream-300 dark:border-obsidian-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-ember-600 text-white flex items-center justify-center shadow-sm group-hover:bg-ember-700 transition-colors">
            <FaTerminal className="text-sm" />
          </div>
          <span className="text-xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
            Code<span className="text-ember-600 dark:text-ember-400">Mentor</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/problems" className={navLinkClass}>
            DSA Sheet (350+)
          </NavLink>
          <NavLink to="/paths" className={navLinkClass}>
            Learning Paths
          </NavLink>
          <NavLink to="/leaderboard" className={navLinkClass}>
            Leaderboard
          </NavLink>
          <button
            onClick={handleAboutClick}
            className="text-sm font-semibold px-3 py-1.5 rounded-lg text-stone-700 dark:text-stone-300 hover:text-ember-600 dark:hover:text-ember-400 hover:bg-cream-200/70 dark:hover:bg-obsidian-800 transition-colors"
          >
            About
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to Cream Light" : "Switch to Obsidian Dark"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-cream-300 dark:border-obsidian-700 bg-cream-100 dark:bg-obsidian-900 text-stone-700 dark:text-stone-300 hover:border-ember-400 dark:hover:border-ember-500 text-xs font-semibold transition-colors"
          >
            {theme === "dark" ? (
              <>
                <FaSun className="text-ember-400" />
                <span className="hidden sm:inline">Cream</span>
              </>
            ) : (
              <>
                <FaMoon className="text-ember-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {user ? (
            <Link
              to="/dashboard"
              className="px-4 py-2 rounded-xl bg-ember-600 hover:bg-ember-700 text-white text-sm font-semibold shadow-sm transition-colors"
            >
              Dashboard →
            </Link>
          ) : (
            <div className="hidden sm:flex items-center gap-2.5">
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-stone-700 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800 transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-ember-600 hover:bg-ember-700 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                Get Started
              </Link>
            </div>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-stone-700 dark:text-stone-300 hover:bg-cream-200 dark:hover:bg-obsidian-800"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-cream-300 dark:border-obsidian-800 bg-cream-50 dark:bg-obsidian-950 px-5 py-4 space-y-2">
          <NavLink
            to="/problems"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800"
          >
            DSA Sheet (350+)
          </NavLink>
          <NavLink
            to="/paths"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800"
          >
            Learning Paths
          </NavLink>
          <NavLink
            to="/leaderboard"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800"
          >
            Leaderboard
          </NavLink>
          <button
            onClick={handleAboutClick}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800"
          >
            About
          </button>
          {!user && (
            <div className="pt-2 flex gap-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2 rounded-xl border border-cream-300 dark:border-obsidian-700 text-sm font-semibold"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2 rounded-xl bg-ember-600 text-white text-sm font-semibold"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default PublicNavbar;
