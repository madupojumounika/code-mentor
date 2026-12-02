import React from "react";
import { Link } from "react-router-dom";
import { FaTerminal } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-cream-300 dark:border-obsidian-800 bg-cream-50 dark:bg-obsidian-950 text-stone-600 dark:text-stone-400">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-ember-600 text-white flex items-center justify-center shadow-sm">
              <FaTerminal className="text-sm" />
            </span>
            <span className="text-lg font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
              Code<span className="text-ember-600 dark:text-ember-400">Mentor</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed max-w-md text-stone-600 dark:text-stone-400">
            A structured coding interview preparation platform featuring a 350+
            problem Pattern-Wise DSA Sheet with direct LeetCode redirects, built-in
            multi-language Terminal IDE, Mock Interviews, and AI code reviews.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-cream-100 mb-4">
            Platform
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/problems" className="hover:text-ember-600 dark:hover:text-ember-400 transition-colors">
                DSA 300+ Sheet
              </Link>
            </li>
            <li>
              <Link to="/paths" className="hover:text-ember-600 dark:hover:text-ember-400 transition-colors">
                Learning Paths
              </Link>
            </li>
            <li>
              <Link to="/simulator" className="hover:text-ember-600 dark:hover:text-ember-400 transition-colors">
                Coding Simulator
              </Link>
            </li>
            <li>
              <Link to="/interview" className="hover:text-ember-600 dark:hover:text-ember-400 transition-colors">
                Mock Interview Mode
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-cream-100 mb-4">
            Community &amp; Account
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/leaderboard" className="hover:text-ember-600 dark:hover:text-ember-400 transition-colors">
                Global Leaderboard
              </Link>
            </li>
            <li>
              <Link to="/skills" className="hover:text-ember-600 dark:hover:text-ember-400 transition-colors">
                Skill Analytics
              </Link>
            </li>
            <li>
              <Link to="/feedback" className="hover:text-ember-600 dark:hover:text-ember-400 transition-colors">
                Code Review Hub
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-ember-600 dark:hover:text-ember-400 transition-colors">
                Sign In / Register
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-200 dark:border-obsidian-800/80">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} CodeMentor. Built for engineers preparing with intention.</p>
          <p className="font-mono">350+ DSA Sheet · LeetCode Redirects · JS · Python · Java · C++</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
