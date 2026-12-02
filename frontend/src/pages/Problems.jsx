import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import { buildDSA300Catalog, mergeCatalogWithRemote } from "../data/dsa300Catalog";
import {
  FaSearch,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaTerminal,
  FaChevronDown,
  FaChevronRight,
  FaBookmark,
  FaRegBookmark,
  FaStickyNote,
} from "react-icons/fa";

const DIFFICULTY_STYLES = {
  Easy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50",
  Medium:
    "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50",
  Hard: "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800/50",
};

const SHEET_TABS = [
  "All 300+ DSA",
  "Blind 75",
  "NeetCode 150",
  "Top Interview",
];

const Problems = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [problems, setProblems] = useState(() => buildDSA300Catalog());
  const [solvedIds, setSolvedIds] = useState(new Set());
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [notesMap, setNotesMap] = useState({});

  const [activeSheet, setActiveSheet] = useState("All 300+ DSA");
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [patternFilter, setPatternFilter] = useState(
    searchParams.get("pattern") || "All"
  );
  const [expandedPatterns, setExpandedPatterns] = useState({});

  const [activeNoteProblem, setActiveNoteProblem] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");

  useEffect(() => {
    const paramPattern = searchParams.get("pattern");
    if (paramPattern) setPatternFilter(paramPattern);
  }, [searchParams]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/problems");
        setProblems(mergeCatalogWithRemote(res.data || []));
      } catch {
        // fallback stays 350+ catalog
      }

      if (user) {
        try {
          const dash = await api.get("/dashboard");
          setSolvedIds(new Set(dash.data?.solvedProblemIds || []));
          setBookmarkedIds(new Set(dash.data?.bookmarkedProblemIds || []));
          const map = {};
          (dash.data?.problemNotes || []).forEach((n) => {
            map[String(n.problemId)] = n.note;
          });
          setNotesMap(map);
        } catch {
          // optional
        }
      }
    };
    load();
  }, [user]);

  const allPatterns = useMemo(() => {
    return ["All", ...Array.from(new Set(problems.map((p) => p.pattern).filter(Boolean)))];
  }, [problems]);

  const filteredList = useMemo(() => {
    return problems.filter((p) => {
      const sheetOk =
        activeSheet === "All 300+ DSA" || (p.sheets || []).includes(activeSheet);
      const diffOk =
        difficultyFilter === "All" || p.difficulty === difficultyFilter;
      const patOk = patternFilter === "All" || p.pattern === patternFilter;
      const q = search.trim().toLowerCase();
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.pattern || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.companies || []).some((c) => c.toLowerCase().includes(q));
      return sheetOk && diffOk && patOk && searchOk;
    });
  }, [problems, activeSheet, difficultyFilter, patternFilter, search]);

  const groupedByPattern = useMemo(() => {
    const groups = {};
    filteredList.forEach((p) => {
      const key = p.pattern || "Core DSA";
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    });
    return Object.entries(groups);
  }, [filteredList]);

  const getKey = (p) => String(p._id || p.slug);

  const handleToggleStatus = async (problem, action) => {
    if (!user) {
      navigate("/login");
      return;
    }
    const key = getKey(problem);
    try {
      const res = await api.post("/user/problem-status", {
        problemId: key,
        action,
      });
      setSolvedIds(new Set(res.data?.solvedProblemIds || []));
      setBookmarkedIds(new Set(res.data?.bookmarkedProblemIds || []));
    } catch {
      // optimistic fallback
      if (action === "toggleSolved") {
        setSolvedIds((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        });
      }
    }
  };

  const handleSaveNote = async () => {
    if (!user || !activeNoteProblem) return;
    const key = getKey(activeNoteProblem);
    try {
      await api.post("/user/problem-status", {
        problemId: key,
        action: "saveNote",
        note: noteDraft,
      });
    } catch {
      // keep local note
    }
    setNotesMap((prev) => ({ ...prev, [key]: noteDraft }));
    setActiveNoteProblem(null);
  };

  const sheetSolvedCount = filteredList.filter(
    (p) => solvedIds.has(String(p._id)) || solvedIds.has(String(p.slug))
  ).length;
  const sheetPercent = filteredList.length
    ? Math.round((sheetSolvedCount / filteredList.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-obsidian-950 py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-3xl p-6 sm:p-8 shadow-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-1.5">
              Complete Interview Problem Sheet
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
              DSA Sheet ({problems.length} Questions)
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
              Organized across {allPatterns.length - 1} core patterns. Click any question
              or the <strong>LeetCode ↗</strong> button to redirect directly to LeetCode,
              or practice in our built-in Coding Simulator.
            </p>
          </div>

          <div className="min-w-[260px] bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {activeSheet}
              </span>
              <span className="text-sm font-extrabold text-ember-600 dark:text-ember-400">
                {sheetSolvedCount} / {filteredList.length} ({sheetPercent}%)
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-cream-300 dark:bg-obsidian-700 overflow-hidden">
              <div
                className="h-full bg-ember-600 dark:bg-ember-500 rounded-full transition-all duration-300"
                style={{ width: `${sheetPercent}%` }}
              />
            </div>
            <Button
              variant="secondary"
              onClick={() => navigate(user ? "/simulator" : "/login")}
              className="w-full py-2 text-xs"
            >
              <FaTerminal className="text-ember-600 dark:text-ember-400" />
              Open Coding Simulator
            </Button>
          </div>
        </div>

        {/* Sheet Tabs */}
        <div className="flex flex-wrap gap-2">
          {SHEET_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveSheet(tab)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                activeSheet === tab
                  ? "bg-ember-600 text-white dark:bg-ember-500 dark:text-obsidian-950 shadow-sm"
                  : "bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 text-stone-700 dark:text-stone-300 hover:border-ember-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-4 shadow-editorial flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3.5 top-3.5 text-stone-400 text-sm" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 350+ questions by title, pattern, or company (Amazon, Google, Meta)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
            />
          </div>

          <select
            value={patternFilter}
            onChange={(e) => setPatternFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-xs sm:text-sm font-semibold text-stone-800 dark:text-cream-100"
          >
            {allPatterns.map((pat) => (
              <option key={pat} value={pat}>
                {pat === "All" ? "All Patterns (19)" : pat}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 flex-wrap">
            {["All", "Easy", "Medium", "Hard"].map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                  difficultyFilter === diff
                    ? "bg-stone-900 text-cream-50 dark:bg-ember-500 dark:text-obsidian-950"
                    : "bg-cream-200/70 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300"
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Pattern Accordions */}
        {groupedByPattern.length === 0 ? (
          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-12 text-center">
            <p className="font-bold text-stone-800 dark:text-cream-100">
              No questions match your filters.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setDifficultyFilter("All");
                setPatternFilter("All");
                setActiveSheet("All 300+ DSA");
              }}
              className="mt-3 text-sm font-semibold text-ember-600 dark:text-ember-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {groupedByPattern.map(([patternName, list]) => {
              const isOpen = expandedPatterns[patternName] !== false;
              const patSolved = list.filter(
                (p) => solvedIds.has(String(p._id)) || solvedIds.has(String(p.slug))
              ).length;

              return (
                <div
                  key={patternName}
                  className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl shadow-editorial overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpandedPatterns((prev) => ({
                        ...prev,
                        [patternName]: !isOpen,
                      }))
                    }
                    className="w-full px-5 py-4 bg-cream-200/40 dark:bg-obsidian-850/70 flex items-center justify-between gap-4 text-left hover:bg-cream-200/70 dark:hover:bg-obsidian-850 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {isOpen ? (
                        <FaChevronDown className="text-xs text-ember-600 dark:text-ember-400" />
                      ) : (
                        <FaChevronRight className="text-xs text-stone-500" />
                      )}
                      <h2 className="font-extrabold text-base sm:text-lg text-stone-900 dark:text-cream-50">
                        {patternName}
                      </h2>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cream-100 dark:bg-obsidian-800 border border-cream-300 dark:border-obsidian-700 text-stone-700 dark:text-stone-300">
                        {patSolved} / {list.length}
                      </span>
                    </div>

                    <div className="hidden sm:block w-36 h-2 rounded-full bg-cream-300 dark:bg-obsidian-800 overflow-hidden">
                      <div
                        className="h-full bg-ember-600 dark:bg-ember-500"
                        style={{
                          width: `${list.length ? (patSolved / list.length) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-cream-200 dark:divide-obsidian-800">
                      {list.map((p, idx) => {
                        const key = getKey(p);
                        const isSolved =
                          solvedIds.has(String(p._id)) || solvedIds.has(String(p.slug));
                        const isBookmarked =
                          bookmarkedIds.has(String(p._id)) ||
                          bookmarkedIds.has(String(p.slug));
                        const hasNote = Boolean(notesMap[key]);

                        return (
                          <div
                            key={p.slug || key}
                            className="px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-cream-100/70 dark:hover:bg-obsidian-850/40 transition-colors"
                          >
                            <div className="flex items-start gap-3.5 min-w-0">
                              <button
                                onClick={() => handleToggleStatus(p, "toggleSolved")}
                                title="Mark solved"
                                className="mt-0.5 shrink-0"
                              >
                                {isSolved ? (
                                  <FaCheckCircle className="text-emerald-600 dark:text-emerald-400 text-lg" />
                                ) : (
                                  <span className="w-4 h-4 rounded-full border-2 border-cream-400 dark:border-obsidian-600 inline-block hover:border-ember-500" />
                                )}
                              </button>

                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-mono text-xs text-stone-400">
                                    #{idx + 1}
                                  </span>
                                  <a
                                    href={p.externalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold text-sm sm:text-base text-stone-900 dark:text-cream-50 hover:text-ember-600 dark:hover:text-ember-400 transition-colors inline-flex items-center gap-1.5"
                                  >
                                    {p.title}
                                    <FaExternalLinkAlt className="text-[10px] opacity-60" />
                                  </a>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                      DIFFICULTY_STYLES[p.difficulty] ||
                                      DIFFICULTY_STYLES.Medium
                                    }`}
                                  >
                                    {p.difficulty}
                                  </span>
                                </div>

                                {(p.companies || []).length > 0 && (
                                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                                    {p.companies.slice(0, 3).map((c) => (
                                      <span
                                        key={c}
                                        className="px-2 py-0.5 rounded bg-cream-200/70 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300 text-[11px]"
                                      >
                                        {c}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 flex-wrap shrink-0">
                              <button
                                onClick={() => handleToggleStatus(p, "toggleBookmark")}
                                title="Bookmark"
                                className="p-2 rounded-lg border border-cream-300 dark:border-obsidian-700 text-stone-600 dark:text-stone-300 hover:border-ember-400"
                              >
                                {isBookmarked ? (
                                  <FaBookmark className="text-ember-600 dark:text-ember-400 text-xs" />
                                ) : (
                                  <FaRegBookmark className="text-xs" />
                                )}
                              </button>

                              <button
                                onClick={() => {
                                  if (!user) return navigate("/login");
                                  setActiveNoteProblem(p);
                                  setNoteDraft(notesMap[key] || "");
                                }}
                                title="Notes"
                                className={`p-2 rounded-lg border text-xs ${
                                  hasNote
                                    ? "border-ember-500 text-ember-700 dark:text-ember-400 bg-ember-50 dark:bg-ember-900/25"
                                    : "border-cream-300 dark:border-obsidian-700 text-stone-600 dark:text-stone-300"
                                }`}
                              >
                                <FaStickyNote />
                              </button>

                              <a
                                href={p.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3.5 py-1.5 rounded-lg bg-ember-600 hover:bg-ember-700 dark:bg-ember-500 dark:hover:bg-ember-400 text-white dark:text-obsidian-950 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                              >
                                LeetCode <FaExternalLinkAlt className="text-[10px]" />
                              </a>

                              <button
                                onClick={() =>
                                  navigate(user ? `/simulator/${p._id || p.slug}` : "/login")
                                }
                                className="px-3 py-1.5 rounded-lg border border-cream-300 dark:border-obsidian-700 bg-cream-100 dark:bg-obsidian-850 text-stone-800 dark:text-cream-100 hover:border-ember-400 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                              >
                                <FaTerminal className="text-ember-600 dark:text-ember-400 text-[10px]" />
                                IDE
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Note Modal */}
      {activeNoteProblem && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveNoteProblem(null)}
        >
          <div
            className="w-full max-w-lg bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-extrabold text-stone-900 dark:text-cream-50 mb-1">
              Notes — {activeNoteProblem.title}
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mb-4">
              Record your key invariant, edge case, or complexity reminder.
            </p>
            <textarea
              rows={5}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write your approach notes..."
              className="w-full p-3 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
            />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setActiveNoteProblem(null)}>
                Cancel
              </Button>
              <Button onClick={handleSaveNote}>Save Note</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Problems;
