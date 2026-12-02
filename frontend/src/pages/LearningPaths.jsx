import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import { buildDSA300Catalog, mergeCatalogWithRemote } from "../data/dsa300Catalog";
import { FaCheckCircle, FaExternalLinkAlt, FaPlay, FaRoute } from "react-icons/fa";

const LearningPaths = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [problems, setProblems] = useState(() => buildDSA300Catalog());
  const [solvedIds, setSolvedIds] = useState(new Set());

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/problems");
        setProblems(mergeCatalogWithRemote(res.data || []));

        if (user) {
          try {
            const dash = await api.get("/dashboard");
            setSolvedIds(new Set(dash.data?.solvedProblemIds || []));
          } catch {
            // optional
          }
        }
      } catch {
        // keep 350+ catalog
      }
    };
    load();
  }, [user]);

  const tracks = useMemo(() => {
    const patterns = Array.from(
      new Set(problems.map((p) => p.pattern).filter(Boolean))
    );
    return patterns.map((pattern, idx) => {
      const items = problems.filter((p) => p.pattern === pattern);
      const solvedCount = items.filter(
        (p) => solvedIds.has(String(p._id)) || solvedIds.has(String(p.slug))
      ).length;
      const percent = items.length ? Math.round((solvedCount / items.length) * 100) : 0;
      const nextProblem =
        items.find(
          (p) => !solvedIds.has(String(p._id)) && !solvedIds.has(String(p.slug))
        ) || items[0];
      return {
        pattern,
        step: String(idx + 1).padStart(2, "0"),
        items,
        solvedCount,
        percent,
        nextProblem,
      };
    });
  }, [problems, solvedIds]);

  const overallPercent = problems.length
    ? Math.round((solvedIds.size / problems.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-obsidian-950 py-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-3xl p-6 sm:p-8 mb-8 shadow-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-2">
              <FaRoute /> 19-Pattern DSA Roadmap
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
              Structured Pattern Learning Paths
            </h1>
            <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-2xl">
              Follow all {problems.length} questions grouped by pattern. Click any question
              to redirect directly to LeetCode or open it in the simulator.
            </p>
          </div>

          <div className="min-w-[240px] bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Overall Mastery
              </span>
              <span className="text-xl font-extrabold text-ember-600 dark:text-ember-400">
                {overallPercent}%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-cream-300 dark:bg-obsidian-700 overflow-hidden">
              <div
                className="h-full bg-ember-600 dark:bg-ember-500 rounded-full transition-all duration-500"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
              {user
                ? `${solvedIds.size} of ${problems.length} problems completed`
                : "Sign in to persist your roadmap progress"}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {tracks.map((track) => (
            <div
              key={track.pattern}
              className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 sm:p-7 shadow-editorial"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-cream-200 dark:border-obsidian-800">
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-ember-100 dark:bg-ember-900/30 text-ember-700 dark:text-ember-300 font-mono text-xs font-bold">
                      PATTERN {track.step}
                    </span>
                    <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                      {track.solvedCount} / {track.items.length} solved ({track.percent}%)
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-cream-50">
                    {track.pattern}
                  </h2>
                </div>

                <Button
                  onClick={() =>
                    navigate(`/problems?pattern=${encodeURIComponent(track.pattern)}`)
                  }
                  className="shrink-0"
                >
                  <FaPlay className="text-xs" />
                  <span>View {track.items.length} Problems in Sheet</span>
                </Button>
              </div>

              <div className="w-full h-1.5 bg-cream-200 dark:bg-obsidian-800 rounded-full overflow-hidden my-5">
                <div
                  className="h-full bg-ember-600 dark:bg-ember-500 transition-all duration-500"
                  style={{ width: `${track.percent}%` }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {track.items.slice(0, 6).map((prob) => {
                  const done =
                    solvedIds.has(String(prob._id)) || solvedIds.has(String(prob.slug));
                  return (
                    <div
                      key={prob.slug}
                      className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                        done
                          ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50"
                          : "bg-cream-100/70 dark:bg-obsidian-850 border-cream-300 dark:border-obsidian-700"
                      }`}
                    >
                      <div className="min-w-0">
                        <a
                          href={prob.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-sm text-stone-900 dark:text-cream-50 hover:text-ember-600 dark:hover:text-ember-400 inline-flex items-center gap-1.5"
                        >
                          <span className="truncate">{prob.title}</span>
                          <FaExternalLinkAlt className="text-[10px] shrink-0" />
                        </a>
                        <div className="mt-2 flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                          <span className="font-semibold text-ember-700 dark:text-ember-400">
                            {prob.difficulty}
                          </span>
                          <span>·</span>
                          <button
                            onClick={() =>
                              navigate(user ? `/simulator/${prob._id || prob.slug}` : "/login")
                            }
                            className="font-semibold text-stone-700 dark:text-stone-300 hover:text-ember-600 dark:hover:text-ember-400"
                          >
                            Open IDE →
                          </button>
                        </div>
                      </div>
                      {done && (
                        <FaCheckCircle className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearningPaths;
