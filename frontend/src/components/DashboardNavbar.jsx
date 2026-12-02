import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useState, useRef, useEffect } from "react";
import {
  FaTerminal,
  FaHome,
  FaCode,
  FaChartLine,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaListUl,
  FaStopwatch,
  FaRoute,
  FaTrophy,
  FaRobot,
  FaUserCog,
  FaSignOutAlt,
} from "react-icons/fa";

const DashboardNavbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [openProfile, setOpenProfile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const dropdownRef = useRef();

  const handleLogout = () => {
    logout();
    setOpenProfile(false);
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
      isActive
        ? "bg-ember-600 text-white dark:bg-ember-500 dark:text-obsidian-950 shadow-sm"
        : "text-stone-700 dark:text-stone-300 hover:bg-cream-200 dark:hover:bg-obsidian-800 hover:text-ember-600 dark:hover:text-ember-400"
    }`;

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenProfile(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FaHome className="text-xs" /> },
    { name: "DSA Sheet", path: "/problems", icon: <FaListUl className="text-xs" /> },
    { name: "Simulator", path: "/simulator", icon: <FaCode className="text-xs" /> },
    { name: "Mock Interview", path: "/interview", icon: <FaStopwatch className="text-xs" /> },
    { name: "Paths", path: "/paths", icon: <FaRoute className="text-xs" /> },
    { name: "Skills", path: "/skills", icon: <FaChartLine className="text-xs" /> },
    { name: "AI Review", path: "/feedback", icon: <FaRobot className="text-xs" /> },
    { name: "Leaderboard", path: "/leaderboard", icon: <FaTrophy className="text-xs" /> },
  ];

  return (
    <nav className="w-full sticky top-0 z-50 bg-cream-50/95 dark:bg-obsidian-950/95 backdrop-blur-md border-b border-cream-300 dark:border-obsidian-800">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-ember-600 text-white flex items-center justify-center shadow-sm">
            <FaTerminal className="text-xs" />
          </div>
          <span className="text-lg font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
            Code<span className="text-ember-600 dark:text-ember-400">Mentor</span>
          </span>
        </Link>

        <div className="hidden xl:flex items-center gap-1 overflow-x-auto">
          {menuItems.map((item) => (
            <NavLink key={item.name} to={item.path} className={linkClass}>
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to Cream Light" : "Switch to Obsidian Dark"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-cream-300 dark:border-obsidian-700 bg-cream-100 dark:bg-obsidian-900 text-stone-700 dark:text-stone-300 hover:border-ember-400 text-xs font-semibold transition-colors"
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

          {user && (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setOpenProfile(!openProfile)}
                className="flex items-center gap-2 p-1 pr-2.5 rounded-full border border-cream-300 dark:border-obsidian-700 bg-cream-100 dark:bg-obsidian-900 hover:border-ember-400 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-ember-600 text-white flex items-center justify-center text-xs font-bold">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <span className="hidden sm:inline text-xs font-semibold text-stone-800 dark:text-cream-100 max-w-[100px] truncate">
                  {user.name}
                </span>
              </button>

              {openProfile && (
                <div className="absolute right-0 mt-2.5 w-60 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl shadow-editorial-lg p-3 z-50">
                  <div className="border-b border-cream-200 dark:border-obsidian-800 pb-2.5 mb-2 px-2">
                    <p className="font-bold text-sm text-stone-900 dark:text-cream-50 truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setOpenProfile(false);
                    }}
                    className="flex items-center gap-2.5 w-full text-left px-2.5 py-2 rounded-lg text-sm font-medium text-stone-700 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800 transition-colors"
                  >
                    <FaUserCog className="text-ember-600 dark:text-ember-400" />
                    Profile &amp; Settings
                  </button>
                  <button
                    onClick={() => {
                      navigate("/dashboard");
                      setOpenProfile(false);
                    }}
                    className="flex items-center gap-2.5 w-full text-left px-2.5 py-2 rounded-lg text-sm font-medium text-stone-700 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800 transition-colors"
                  >
                    <FaHome className="text-ember-600 dark:text-ember-400" />
                    Dashboard
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 w-full text-left px-2.5 py-2 mt-1 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                  >
                    <FaSignOutAlt />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            className="xl:hidden p-2 rounded-lg text-stone-700 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="xl:hidden border-t border-cream-300 dark:border-obsidian-800 bg-cream-50 dark:bg-obsidian-950 px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setMobileMenu(false)}
              className={linkClass}
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default DashboardNavbar;
