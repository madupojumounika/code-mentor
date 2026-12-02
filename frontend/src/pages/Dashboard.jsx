import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
} from "react-icons/fa";

const CATALOG_COUNT = buildDSA300Catalog().length;

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/dashboard")
      .then((res) => setDashboardData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100 dark:bg-obsidian-950">
        <p className="text-sm font-semibold text-stone-500 dark:text-stone-400 animate-pulse">
          Loading your workspace...
        </p>
      </div>
    );
  }

  const recentActivity = dashboardData?.recentActivity || [];
  const upcomingChallenges = dashboardData?.upcomingChallenges || [];
  const skills = dashboardData?.skills || [];
  const practiceRecommendations = dashboardData?.practiceRecommendations || [];
  const learningPaths = dashboardData?.learningPaths || [];

  const totalProblemsDisplay = Math.max(
    dashboardData?.totalProblems ?? 0,
    CATALOG_COUNT
  );

  const stats = [
    {
      title: "Problems Solved",
      value: `${dashboardData?.problemsSolved ?? 0} / ${totalProblemsDisplay}`,
      subtitle: `${dashboardData?.totalSubmissions ?? 0} total submissions`,
      icon: FaCheckCircle,
      accentClass:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400",
    },
    {
      title: "Acceptance Rate",
      value: dashboardData ? `${dashboardData.avgScore}%` : "0%",
      subtitle: "Across submitted runs",
      icon: FaBolt,
      accentClass:
        "bg-ember-100 text-ember-600 dark:bg-ember-900/30 dark:text-ember-400",
    },
    {
      title: "Current Streak",
      value: `${dashboardData?.streak ?? 0} days`,
      subtitle: "Keep solving daily",
      icon: FaFire,
      accentClass:
        "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400",
    },
    {
      title: "Focus Areas",
      value:
        dashboardData?.weakAreas?.length > 0
          ? dashboardData.weakAreas.slice(0, 2).join(", ")
          : "All On Track",
      subtitle:
        dashboardData?.weakAreas?.length > 0
          ? "Topics below 80% accuracy"
          : "No weak patterns detected",
      icon: FaExclamationTriangle,
      accentClass:
        dashboardData?.weakAreas?.length > 0
          ? "bg-red-100 text-red-600 dark:bg-red-950/60 dark:text-red-400"
          : "bg-cream-200 text-stone-700 dark:bg-obsidian-800 dark:text-stone-300",
    },
  ];

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-obsidian-950 px-5 sm:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-1">
              Overview
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
              Welcome back, {user?.name || "Engineer"}
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              Target role: {user?.targetRole || "Software Engineer"} · Track your daily
              interview progress.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="secondary" onClick={() => navigate("/problems")}>
              DSA Sheet (350+)
            </Button>
            <Button variant="secondary" onClick={() => navigate("/interview")}>
              <FaStopwatch className="text-ember-600 dark:text-ember-400" />
              Mock Interview
            </Button>
            <Button onClick={() => navigate("/simulator")}>
              <FaCode />
              Open Simulator
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => (
            <DashboardCard key={stat.title} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                Recent Submissions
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
                          {item.status} · {item.language || "js"}
                          {item.score ? ` · ${item.score}% review` : ""}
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
                        onClick={() => navigate(`/simulator/${item.problemId}`)}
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
                  No submissions yet. Solve your first problem to start tracking!
                </p>
                <Button onClick={() => navigate("/problems")}>Open 350+ DSA Sheet</Button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                Up Next for You
              </h2>
              <Link
                to="/problems"
                className="text-xs font-semibold text-ember-600 dark:text-ember-400 hover:underline"
              >
                DSA Sheet →
              </Link>
            </div>

            {upcomingChallenges.length ? (
              <div className="space-y-3">
                {upcomingChallenges.map((item, idx) => {
                  const isObj = typeof item === "object" && item !== null;
                  const title = isObj ? item.title : item;
                  const id = isObj ? item._id : null;
                  return (
                    <div
                      key={id || idx}
                      className="p-3.5 rounded-xl bg-cream-100/70 dark:bg-obsidian-850 border border-cream-200 dark:border-obsidian-800 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-stone-900 dark:text-cream-50 truncate">
                          {title}
                        </p>
                        {isObj && (
                          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                            {item.pattern} ·{" "}
                            <span className="text-ember-600 dark:text-ember-400 font-semibold">
                              {item.difficulty}
                            </span>
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {isObj && item.externalUrl && (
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
                          onClick={() =>
                            navigate(id ? `/simulator/${id}` : "/simulator")
                          }
                          className="p-2 rounded-lg bg-ember-600 text-white hover:bg-ember-700"
                          title="Open in Simulator"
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                Track Progress
              </h2>
              <Link
                to="/paths"
                className="text-xs font-semibold text-ember-600 dark:text-ember-400 hover:underline"
              >
                Full roadmap →
              </Link>
            </div>
            <div className="space-y-4">
              {learningPaths.slice(0, 6).map((track) => (
                <div key={track.category}>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-stone-800 dark:text-cream-100">
                      {track.category}
                    </span>
                    <span className="text-stone-500 dark:text-stone-400">
                      {track.solved}/{track.total} ({track.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-cream-200 dark:bg-obsidian-800 overflow-hidden">
                    <div
                      className="h-full bg-ember-600 dark:bg-ember-500 rounded-full transition-all duration-500"
                      style={{ width: `${track.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50">
                  Pattern Accuracy
                </h2>
                <Link
                  to="/skills"
                  className="text-xs font-semibold text-ember-600 dark:text-ember-400 hover:underline"
                >
                  Analytics →
                </Link>
              </div>
              {skills.length ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3.5 rounded-xl bg-cream-100/80 dark:bg-obsidian-850 border border-cream-200 dark:border-obsidian-800"
                    >
                      <p className="text-xs font-semibold text-stone-600 dark:text-stone-400 truncate">
                        {skill.name}
                      </p>
                      <p className="text-xl font-extrabold text-ember-600 dark:text-ember-400 mt-1">
                        {skill.score}%
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  Submit solutions to unlock pattern-by-pattern accuracy metrics.
                </p>
              )}
            </div>

            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50 mb-4">
                Recommended Practice
              </h2>
              {practiceRecommendations.length ? (
                <div className="space-y-3">
                  {practiceRecommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      onClick={() =>
                        navigate(
                          rec.problemId ? `/simulator/${rec.problemId}` : "/simulator"
                        )
                      }
                      className="p-3.5 rounded-xl bg-ember-50/70 dark:bg-ember-900/20 border border-ember-200 dark:border-ember-800/50 cursor-pointer hover:border-ember-500 transition-colors flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-bold text-sm text-stone-900 dark:text-cream-50">
                          {rec.title}
                        </p>
                        <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                          {rec.description}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-ember-700 dark:text-ember-300 shrink-0">
                        Solve →
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  No weak-area recommendations right now — keep exploring the roadmap!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
