import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { FaTrophy, FaFire, FaMedal, FaSearch } from "react-icons/fa";

const Leaderboard = () => {
  const [entries, setEntries] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api
      .get("/leaderboard")
      .then((res) => {
        setEntries(res.data?.leaderboard || []);
        setCurrentUser(res.data?.currentUser || null);
      })
      .catch((err) => {
        console.error("Leaderboard error:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = entries.filter(
    (e) =>
      !search.trim() ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      (e.targetRole || "").toLowerCase().includes(search.toLowerCase()) ||
      (e.topSkill || "").toLowerCase().includes(search.toLowerCase())
  );

  const topThree = entries.slice(0, 3);

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-obsidian-950 py-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-1.5">
              Community Standings
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
              Global Leaderboard
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
              Ranked by unique problems solved, cumulative evaluation score, and accuracy.
            </p>
          </div>

          {currentUser && (
            <div className="bg-ember-50 dark:bg-ember-900/25 border border-ember-200 dark:border-ember-800/60 rounded-2xl px-5 py-3 flex items-center gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ember-700 dark:text-ember-300">
                  Your Rank
                </p>
                <p className="text-2xl font-extrabold text-stone-900 dark:text-cream-50">
                  #{currentUser.rank}
                </p>
              </div>
              <div className="h-8 w-px bg-ember-200 dark:bg-ember-800/60" />
              <div className="text-xs text-stone-700 dark:text-stone-300 space-y-0.5">
                <p>
                  <span className="font-bold">{currentUser.problemsSolved}</span> solved
                </p>
                <p>
                  <span className="font-bold">{currentUser.totalScore}</span> pts
                </p>
              </div>
            </div>
          )}
        </div>

        {!loading && topThree.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {topThree.map((person, idx) => (
              <div
                key={person.userId}
                className={`rounded-2xl p-6 border shadow-editorial ${
                  idx === 0
                    ? "bg-stone-900 text-cream-50 border-ember-500/60 dark:bg-obsidian-850"
                    : "bg-cream-50 dark:bg-obsidian-900 border-cream-300 dark:border-obsidian-700"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${
                      idx === 0
                        ? "bg-ember-600 text-white"
                        : "bg-cream-200 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300"
                    }`}
                  >
                    {idx === 0 ? <FaTrophy /> : <FaMedal />} Rank #{person.rank}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-ember-500">
                    <FaFire /> {person.streak}d streak
                  </span>
                </div>

                <h3
                  className={`text-xl font-extrabold truncate ${
                    idx === 0 ? "text-cream-50" : "text-stone-900 dark:text-cream-50"
                  }`}
                >
                  {person.name}
                </h3>
                <p
                  className={`text-xs mt-0.5 ${
                    idx === 0 ? "text-stone-400" : "text-stone-500 dark:text-stone-400"
                  }`}
                >
                  {person.targetRole} · Top: {person.topSkill}
                </p>

                <div className="mt-5 pt-4 border-t border-stone-700/30 dark:border-obsidian-700 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-lg font-extrabold">{person.problemsSolved}</p>
                    <p className="text-[11px] opacity-75">Solved</p>
                  </div>
                  <div>
                    <p className="text-lg font-extrabold">{person.avgScore}%</p>
                    <p className="text-[11px] opacity-75">Accuracy</p>
                  </div>
                  <div>
                    <p className="text-lg font-extrabold text-ember-500">
                      {person.totalScore}
                    </p>
                    <p className="text-[11px] opacity-75">Points</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mb-4 relative max-w-md">
          <FaSearch className="absolute left-3.5 top-3.5 text-stone-400 text-sm" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a coder, role, or skill..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
          />
        </div>

        <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl shadow-editorial overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-stone-500 animate-pulse">
              Loading leaderboard...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-stone-500">
              No leaderboard entries found yet. Submit a problem to appear here!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-cream-300 dark:border-obsidian-800 bg-cream-200/50 dark:bg-obsidian-850 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3.5 px-5">Rank</th>
                    <th className="py-3.5 px-4">Engineer</th>
                    <th className="py-3.5 px-4">Top Pattern</th>
                    <th className="py-3.5 px-4">Solved</th>
                    <th className="py-3.5 px-4">Accuracy</th>
                    <th className="py-3.5 px-4">Streak</th>
                    <th className="py-3.5 px-5 text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-200 dark:divide-obsidian-800 text-sm">
                  {filtered.map((entry) => (
                    <tr
                      key={entry.userId}
                      className={
                        entry.isCurrentUser
                          ? "bg-ember-50 dark:bg-ember-900/20 font-semibold"
                          : "hover:bg-cream-100/70 dark:hover:bg-obsidian-850/60 transition-colors"
                      }
                    >
                      <td className="py-3.5 px-5 font-mono font-bold text-stone-700 dark:text-stone-300">
                        #{entry.rank}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-ember-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                            {entry.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-stone-900 dark:text-cream-50">
                              {entry.name}{" "}
                              {entry.isCurrentUser && (
                                <span className="ml-1.5 text-[10px] px-2 py-0.5 rounded-full bg-ember-600 text-white">
                                  You
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-stone-500 dark:text-stone-400">
                              {entry.targetRole}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-md bg-cream-200/80 dark:bg-obsidian-800 text-xs text-stone-700 dark:text-stone-300">
                          {entry.topSkill}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-stone-900 dark:text-cream-50">
                        {entry.problemsSolved}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300">
                        {entry.avgScore}%
                      </td>
                      <td className="py-3.5 px-4 text-ember-600 dark:text-ember-400 font-semibold">
                        {entry.streak}d
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono font-bold text-stone-900 dark:text-cream-50">
                        {entry.totalScore}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
