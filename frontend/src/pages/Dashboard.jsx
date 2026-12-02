import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import Button from "../components/Button";
import DashboardCard from "../components/DashboardCard";
import { buildDSA300Catalog } from "../data/dsa300Catalog";
import {
  FaCheckCircle,
  FaBolt,
  FaExclamationTriangle,
  FaFire,
  FaArrowRight,
  FaStopwatch,
  FaCode,
  FaRobot,
  FaExternalLinkAlt,
  FaTrophy,
  FaRoute,
  FaBookmark,
  FaStickyNote,
  FaChartBar,
} from "react-icons/fa";

const CATALOG = buildDSA300Catalog();

const DIFFICULTY_COLORS = {
  Easy: "#10B981",
  Medium: "#F59E0B",
  Hard: "#EF4444",
};

const LANG_COLORS = {
  JavaScript: "#F59E0B",
  Python: "#38BDF8",
  Java: "#EA580C",
  "C++": "#8B5CF6",
};

const buildFallbackDaily = () => {
  const days = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date(Date.now() - i * 86400000);
    days.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      submissions: 0,
      accepted: 0,
      avgScore: 0,
    });
  }
  return days;
};

const buildFallbackHeatmap = () => {
  const cells = [];
  for (let i = 83; i >= 0; i -= 1) {
    const d = new Date(Date.now() - i * 86400000);
    cells.push({
      date: d.toISOString().slice(0, 10),
      count: 0,
      accepted: 0,
    });
  }
  return cells;
};

const buildFallbackDifficulty = () =>
  ["Easy", "Medium", "Hard"].map((diff) => {
    const total = CATALOG.filter((p) => p.difficulty === diff).length;
    return { difficulty: diff, solved: 0, total, percent: 0 };
  });

const buildFallbackSheets = () =>
  ["All 300+ DSA", "Blind 75", "NeetCode 150", "Striver SDE", "LeetCode Top 150"].map(
    (sheet) => {
      const total =
        sheet === "All 300+ DSA"
          ? CATALOG.length
          : CATALOG.filter((p) => (p.sheets || []).includes(sheet)).length;
      return { sheet, solved: 0, total, percent: 0 };
    }
  );

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-obsidian-950/95 text-cream-50 border border-obsidian-700 rounded-xl px-3.5 py-2.5 shadow-editorial-lg text-xs">
      <p className="font-bold text-cream-100 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="flex items-center gap-2 text-stone-300">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color || "#EA580C" }}
          />
          <span>{entry.name}:</span>
          <span className="font-bold text-cream-50">{entry.value}</span>
        </p>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trendMode, setTrendMode] = useState("activity");
  const [analyticsTab, setAnalyticsTab] = useState("patterns");

  useEffect(() => {
    api
      .get("/dashboard")
      .then((res) => setDashboardData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const recentActivity = dashboardData?.recentActivity || [];
  const upcomingChallenges = dashboardData?.upcomingChallenges || [];
  const skills = useMemo(() => dashboardData?.skills || [], [dashboardData]);
  const practiceRecommendations = dashboardData?.practiceRecommendations || [];
  const learningPaths = useMemo(
    () => dashboardData?.learningPaths || [],
    [dashboardData]
  );

  const dailyActivity = useMemo(
    () =>
      dashboardData?.dailyActivity?.length
        ? dashboardData.dailyActivity
        : buildFallbackDaily(),
    [dashboardData]
  );

  const heatmap = useMemo(
    () =>
      dashboardData?.heatmap?.length
        ? dashboardData.heatmap
        : buildFallbackHeatmap(),
    [dashboardData]
  );

  const difficultyStats = useMemo(
    () =>
      dashboardData?.difficultyStats?.length
        ? dashboardData.difficultyStats
        : buildFallbackDifficulty(),
    [dashboardData]
  );

  const sheetProgress = useMemo(
    () =>
      dashboardData?.sheetProgress?.length
        ? dashboardData.sheetProgress
        : buildFallbackSheets(),
    [dashboardData]
  );

  const languageStats = useMemo(
    () =>
      dashboardData?.languageStats?.length
        ? dashboardData.languageStats
        : [
            { label: "JavaScript", total: 0, passed: 0, accuracy: 0 },
            { label: "Python", total: 0, passed: 0, accuracy: 0 },
            { label: "Java", total: 0, passed: 0, accuracy: 0 },
            { label: "C++", total: 0, passed: 0, accuracy: 0 },
          ],
    [dashboardData]
  );

  const totalProblemsDisplay = Math.max(
    dashboardData?.totalProblems ?? 0,
    CATALOG.length
  );
  const problemsSolved = dashboardData?.problemsSolved ?? 0;
  const solvedPercent = totalProblemsDisplay
    ? Math.round((problemsSolved / totalProblemsDisplay) * 100)
    : 0;
  const activeDays12w = heatmap.filter((c) => c.count > 0).length;

  const difficultyPieData = useMemo(() => {
    const solvedTotal = difficultyStats.reduce((s, d) => s + d.solved, 0);
    if (solvedTotal > 0) {
      return difficultyStats.map((d) => ({
        name: d.difficulty,
        value: d.solved,
        color: DIFFICULTY_COLORS[d.difficulty] || "#EA580C",
      }));
    }
    return difficultyStats.map((d) => ({
      name: `${d.difficulty} (Pool)`,
      value: d.total,
      color: DIFFICULTY_COLORS[d.difficulty] || "#EA580C",
    }));
  }, [difficultyStats]);

  const patternBarData = useMemo(() => {
    if (skills.length > 0) {
      return skills.slice(0, 8).map((s) => ({
        name: s.name.length > 14 ? `${s.name.slice(0, 13)}…` : s.name,
        fullName: s.name,
        Accuracy: s.score,
        Attempts: s.attempts || 0,
      }));
    }
    return learningPaths.slice(0, 8).map((lp) => ({
      name: lp.category.length > 14 ? `${lp.category.slice(0, 13)}…` : lp.category,
      fullName: lp.category,
      Accuracy: lp.percent,
      Attempts: lp.total,
    }));
  }, [skills, learningPaths]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100 dark:bg-obsidian-950">
        <p className="text-sm font-semibold text-stone-500 dark:text-stone-400 animate-pulse">
          Loading analytics workspace...
        </p>
      </div>
    );
  }

  const stats = [
    {
      title: "Problems Solved",
      value: `${problemsSolved} / ${totalProblemsDisplay}`,
      subtitle: `${solvedPercent}% sheet completion · ${dashboardData?.totalSubmissions ?? 0} runs`,
      icon: FaCheckCircle,
      accentClass:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400",
    },
    {
      title: "Acceptance Rate",
      value: dashboardData ? `${dashboardData.avgScore}%` : "0%",
      subtitle: `${dashboardData?.bookmarkedProblemIds?.length ?? 0} bookmarked · ${dashboardData?.problemNotes?.length ?? 0} notes`,
      icon: FaBolt,
      accentClass:
        "bg-ember-100 text-ember-600 dark:bg-ember-900/30 dark:text-ember-400",
    },
    {
      title: "Current Streak",
      value: `${dashboardData?.streak ?? 0} days`,
      subtitle: `${activeDays12w} active days in last 12 weeks`,
      icon: FaFire,
      accentClass:
        "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400",
    },
    {
      title: "Global Rank & Focus",
      value: dashboardData?.rank
        ? `#${dashboardData.rank}${dashboardData.totalUsers ? ` / ${dashboardData.totalUsers}` : ""}`
        : dashboardData?.weakAreas?.length
        ? dashboardData.weakAreas[0]
        : "On Track",
      subtitle:
        dashboardData?.weakAreas?.length > 0
          ? `Focus: ${dashboardData.weakAreas.slice(0, 2).join(", ")}`
          : `${dashboardData?.totalScore ?? 0} total points earned`,
      icon: dashboardData?.weakAreas?.length ? FaExclamationTriangle : FaTrophy,
      accentClass:
        dashboardData?.weakAreas?.length > 0
          ? "bg-red-100 text-red-600 dark:bg-red-950/60 dark:text-red-400"
          : "bg-ember-100 text-ember-600 dark:bg-ember-900/30 dark:text-ember-400",
    },
  ];

  // Group 84 days into 12 week columns of 7 days for heatmap
  const heatmapWeeks = [];
  for (let w = 0; w < 12; w += 1) {
    heatmapWeeks.push(heatmap.slice(w * 7, w * 7 + 7));
  }

  const getHeatCellClass = (count) => {
    if (!count) return "bg-cream-200 dark:bg-obsidian-800";
    if (count === 1) return "bg-ember-200 dark:bg-ember-900/60";
    if (count <= 3) return "bg-ember-400 dark:bg-ember-700";
    return "bg-ember-600 dark:bg-ember-500";
  };

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-obsidian-950 px-4 sm:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Executive Header */}
        <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-3xl p-6 sm:p-7 shadow-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ember-100 dark:bg-ember-900/30 text-ember-700 dark:text-ember-300 text-xs font-bold uppercase tracking-wider">
                <FaChartBar className="text-[10px]" /> Analytics Overview
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cream-200 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300 text-xs font-semibold">
                {user?.targetRole || "Software Engineer"}
              </span>
              {dashboardData?.rank && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                  <FaTrophy className="text-[10px]" /> Rank #{dashboardData.rank} ·{" "}
                  {dashboardData.totalScore ?? 0} pts
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
              Welcome back, {user?.name || "Engineer"}
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              Track your {totalProblemsDisplay}-problem DSA mastery, multi-language judge runs,
              consistency streaks, and AI review metrics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="secondary" onClick={() => navigate("/problems")}>
              DSA Sheet (350+)
            </Button>
            <Button variant="secondary" onClick={() => navigate("/interview")}>
              <FaStopwatch className="text-ember-600 dark:text-ember-400" />
              Mock Interview
            </Button>
            <Button onClick={() => navigate("/simulator")}>
              <FaCode />
              Open IDE
            </Button>
          </div>
        </div>

        {/* Row 1: KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => (
            <DashboardCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Row 2: 14-Day Activity AreaChart + Difficulty Donut */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                  14-Day Coding Velocity
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Daily submissions vs. accepted solutions across all languages
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-cream-200/80 dark:bg-obsidian-850 p-1 border border-cream-300 dark:border-obsidian-700">
                <button
                  onClick={() => setTrendMode("activity")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    trendMode === "activity"
                      ? "bg-ember-600 text-white"
                      : "text-stone-600 dark:text-stone-300"
                  }`}
                >
                  Submissions
                </button>
                <button
                  onClick={() => setTrendMode("score")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    trendMode === "score"
                      ? "bg-ember-600 text-white"
                      : "text-stone-600 dark:text-stone-300"
                  }`}
                >
                  AI Review Score %
                </button>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                {trendMode === "activity" ? (
                  <AreaChart data={dailyActivity} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="cmSubGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EA580C" stopOpacity={0.38} />
                        <stop offset="95%" stopColor="#EA580C" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="cmAccGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7DDD0" strokeOpacity={0.5} />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#78716C" }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#78716C" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="submissions"
                      name="Total Runs"
                      stroke="#EA580C"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#cmSubGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="accepted"
                      name="Accepted"
                      stroke="#10B981"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#cmAccGrad)"
                    />
                  </AreaChart>
                ) : (
                  <AreaChart data={dailyActivity} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="cmScoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7DDD0" strokeOpacity={0.5} />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#78716C" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#78716C" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="avgScore"
                      name="Avg AI Score %"
                      stroke="#F59E0B"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#cmScoreGrad)"
                    />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Difficulty Donut + Bars */}
          <div className="lg:col-span-4 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                Difficulty Breakdown
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {problemsSolved > 0
                  ? `${problemsSolved} solved across Easy, Medium & Hard`
                  : `All ${totalProblemsDisplay} DSA problems ready to solve`}
              </p>
            </div>

            <div className="h-44 w-full relative my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={difficultyPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={70}
                    paddingAngle={3}
                  >
                    {difficultyPieData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-extrabold text-stone-900 dark:text-cream-50">
                  {problemsSolved}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-bold text-stone-500 dark:text-stone-400">
                  Solved
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {difficultyStats.map((d) => (
                <div key={d.difficulty}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-1.5 text-stone-800 dark:text-cream-100">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: DIFFICULTY_COLORS[d.difficulty] }}
                      />
                      {d.difficulty}
                    </span>
                    <span className="text-stone-500 dark:text-stone-400">
                      {d.solved} / {d.total} ({d.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-cream-200 dark:bg-obsidian-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(d.percent, d.solved > 0 ? 4 : 0)}%`,
                        backgroundColor: DIFFICULTY_COLORS[d.difficulty],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: Pattern Accuracy / Language Mix BarChart + 12-Week Heatmap & Sheet Mastery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                  {analyticsTab === "patterns" ? "Pattern Mastery" : "Language Mix"}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {analyticsTab === "patterns"
                    ? skills.length > 0
                      ? "Your submission accuracy % by DSA pattern"
                      : "Roadmap pattern completion % across catalog"
                    : "Submissions & pass rate across JS, Python, Java & C++"}
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-cream-200/80 dark:bg-obsidian-850 p-1 border border-cream-300 dark:border-obsidian-700">
                <button
                  onClick={() => setAnalyticsTab("patterns")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    analyticsTab === "patterns"
                      ? "bg-ember-600 text-white"
                      : "text-stone-600 dark:text-stone-300"
                  }`}
                >
                  Patterns
                </button>
                <button
                  onClick={() => setAnalyticsTab("languages")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    analyticsTab === "languages"
                      ? "bg-ember-600 text-white"
                      : "text-stone-600 dark:text-stone-300"
                  }`}
                >
                  Languages
                </button>
              </div>
            </div>

            {analyticsTab === "patterns" ? (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={patternBarData} margin={{ top: 8, right: 12, left: -18, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7DDD0" strokeOpacity={0.5} />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 10, fill: "#78716C" }}
                      interval={0}
                      angle={-18}
                      textAnchor="end"
                    />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#78716C" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="Accuracy" name="Mastery %" fill="#EA580C" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={languageStats} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E7DDD0" strokeOpacity={0.5} />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#78716C" }} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#78716C" }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="total" name="Total Runs" radius={[6, 6, 0, 0]}>
                        {languageStats.map((l, idx) => (
                          <Cell
                            key={idx}
                            fill={LANG_COLORS[l.label] || "#EA580C"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {languageStats.map((l) => (
                    <div
                      key={l.label}
                      className="p-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-200 dark:border-obsidian-800 text-center"
                    >
                      <p className="text-xs font-bold text-stone-800 dark:text-cream-100">
                        {l.label}
                      </p>
                      <p className="text-sm font-extrabold text-ember-600 dark:text-ember-400">
                        {l.total} runs
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400">
                        {l.accuracy}% pass
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 12-Week Heatmap + Sheet Mastery */}
          <div className="lg:col-span-6 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                    12-Week Consistency Heatmap
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {activeDays12w} active coding days in the past 84 days
                  </p>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-stone-500 dark:text-stone-400">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-sm bg-cream-200 dark:bg-obsidian-800" />
                  <span className="w-2.5 h-2.5 rounded-sm bg-ember-200 dark:bg-ember-900/60" />
                  <span className="w-2.5 h-2.5 rounded-sm bg-ember-400 dark:bg-ember-700" />
                  <span className="w-2.5 h-2.5 rounded-sm bg-ember-600 dark:bg-ember-500" />
                  <span>More</span>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-1.5 p-3 rounded-xl bg-cream-100/70 dark:bg-obsidian-850 border border-cream-200 dark:border-obsidian-800">
                {heatmapWeeks.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-1.5">
                    {week.map((cell) => (
                      <div
                        key={cell.date}
                        title={`${cell.date}: ${cell.count} submission${cell.count === 1 ? "" : "s"}`}
                        className={`aspect-square rounded-[4px] transition-transform hover:scale-125 ${getHeatCellClass(
                          cell.count
                        )}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-extrabold text-stone-900 dark:text-cream-50">
                  DSA Sheet Completion
                </h3>
                <Link
                  to="/problems"
                  className="text-xs font-semibold text-ember-600 dark:text-ember-400 hover:underline"
                >
                  Open Sheets →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sheetProgress.slice(1).map((sp) => (
                  <button
                    key={sp.sheet}
                    onClick={() => navigate("/problems")}
                    className="text-left p-3 rounded-xl bg-cream-100/80 dark:bg-obsidian-850 border border-cream-200 dark:border-obsidian-800 hover:border-ember-400 transition-colors"
                  >
                    <div className="flex justify-between items-baseline text-xs font-bold mb-1.5">
                      <span className="text-stone-900 dark:text-cream-50">{sp.sheet}</span>
                      <span className="text-ember-600 dark:text-ember-400">
                        {sp.solved}/{sp.total}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-cream-200 dark:bg-obsidian-800 overflow-hidden">
                      <div
                        className="h-full bg-ember-600 dark:bg-ember-500 rounded-full"
                        style={{ width: `${Math.max(sp.percent, sp.solved > 0 ? 4 : 0)}%` }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 4: Recent Submissions + Next Challenges & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                Recent Submissions &amp; AI Reviews
              </h2>
              <Link
                to="/feedback"
                className="text-xs font-semibold text-ember-600 dark:text-ember-400 hover:underline"
              >
                All reviews →
              </Link>
            </div>

            {recentActivity.length ? (
              <div className="space-y-3">
                {recentActivity.map((item, idx) => (
                  <div
                    key={item.submissionId || idx}
                    className="p-3.5 rounded-xl bg-cream-100/70 dark:bg-obsidian-850 border border-cream-200 dark:border-obsidian-800 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          item.status === "Accepted" || item.status === "Solved"
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-stone-900 dark:text-cream-50 truncate">
                          {item.problemTitle || item.problemId}
                        </p>
                        <p className="text-xs text-stone-500 dark:text-stone-400">
                          {item.status} · {item.language || "js"} · {item.pattern || "DSA"}
                          {item.score ? ` · AI ${item.score}%` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.submissionId && (
                        <button
                          onClick={() => navigate(`/feedback/${item.submissionId}`)}
                          className="px-2.5 py-1 rounded-lg bg-ember-50 dark:bg-ember-900/30 text-ember-700 dark:text-ember-300 text-xs font-semibold hover:bg-ember-600 hover:text-white transition-colors inline-flex items-center gap-1"
                        >
                          <FaRobot className="text-[10px]" /> Review
                        </button>
                      )}
                      <button
                        onClick={() => navigate(`/simulator/${item.slug || item.problemId}`)}
                        className="px-2.5 py-1 rounded-lg border border-cream-300 dark:border-obsidian-700 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-cream-200 dark:hover:bg-obsidian-800"
                      >
                        Retry
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center border border-dashed border-cream-300 dark:border-obsidian-700 rounded-xl">
                <p className="text-sm text-stone-500 dark:text-stone-400 mb-3">
                  No submissions yet. Submit your first solution in the IDE to populate charts &amp; AI reviews!
                </p>
                <Button onClick={() => navigate("/problems")}>Open 350+ DSA Sheet</Button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                  Up Next for You
                </h2>
                <Link
                  to="/problems"
                  className="text-xs font-semibold text-ember-600 dark:text-ember-400 hover:underline"
                >
                  All 350+ →
                </Link>
              </div>

              {upcomingChallenges.length ? (
                <div className="space-y-2.5">
                  {upcomingChallenges.slice(0, 4).map((item, idx) => {
                    const id = item.slug || item._id;
                    return (
                      <div
                        key={id || idx}
                        className="p-3 rounded-xl bg-cream-100/70 dark:bg-obsidian-850 border border-cream-200 dark:border-obsidian-800 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-stone-900 dark:text-cream-50 truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-stone-500 dark:text-stone-400">
                            {item.pattern} ·{" "}
                            <span className="text-ember-600 dark:text-ember-400 font-semibold">
                              {item.difficulty}
                            </span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {item.externalUrl && (
                            <a
                              href={item.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg border border-cream-300 dark:border-obsidian-700 text-ember-600 dark:text-ember-400 hover:border-ember-500"
                              title="Solve on LeetCode"
                            >
                              <FaExternalLinkAlt className="text-[10px]" />
                            </a>
                          )}
                          <button
                            onClick={() => navigate(id ? `/simulator/${id}` : "/simulator")}
                            className="p-2 rounded-lg bg-ember-600 text-white hover:bg-ember-700"
                            title="Open in IDE"
                          >
                            <FaArrowRight className="text-[10px]" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  Explore the 350+ DSA Sheet to pick your next challenge!
                </p>
              )}
            </div>

            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50 mb-3">
                Recommended Weak-Area Drill
              </h2>
              {practiceRecommendations.length ? (
                <div className="space-y-2.5">
                  {practiceRecommendations.slice(0, 3).map((rec, idx) => (
                    <div
                      key={idx}
                      onClick={() =>
                        navigate(
                          rec.slug || rec.problemId
                            ? `/simulator/${rec.slug || rec.problemId}`
                            : "/simulator"
                        )
                      }
                      className="p-3 rounded-xl bg-ember-50/70 dark:bg-ember-900/20 border border-ember-200 dark:border-ember-800/50 cursor-pointer hover:border-ember-500 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-stone-900 dark:text-cream-50 truncate">
                          {rec.title}
                        </p>
                        <p className="text-xs text-stone-600 dark:text-stone-400 truncate">
                          {rec.pattern} · {rec.difficulty}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-ember-700 dark:text-ember-300 shrink-0">
                        Solve →
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  No weak areas detected yet. Keep solving across different patterns!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Row 5: Quick Feature Dock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "19-Pattern Roadmap",
              desc: `${learningPaths.length || 19} structured tracks`,
              icon: FaRoute,
              to: "/paths",
            },
            {
              title: "Detailed Skill Charts",
              desc: "Deep pattern & time history",
              icon: FaChartBar,
              to: "/skills",
            },
            {
              title: "Bookmarks & Notes",
              desc: `${dashboardData?.bookmarkedProblemIds?.length ?? 0} saved · ${dashboardData?.problemNotes?.length ?? 0} notes`,
              icon: dashboardData?.bookmarkedProblemIds?.length ? FaBookmark : FaStickyNote,
              to: "/problems",
            },
            {
              title: "Global Leaderboard",
              desc: "Compare streaks & points",
              icon: FaTrophy,
              to: "/leaderboard",
            },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.title}
                to={tile.to}
                className="p-4 rounded-2xl bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 hover:border-ember-500 transition-all shadow-editorial flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-ember-100 dark:bg-ember-900/30 text-ember-600 dark:text-ember-400 flex items-center justify-center shrink-0 group-hover:bg-ember-600 group-hover:text-white transition-colors">
                  <Icon />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-sm text-stone-900 dark:text-cream-50 truncate">
                    {tile.title}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                    {tile.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
