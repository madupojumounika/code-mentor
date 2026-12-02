import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaTrophy,
  FaCheckCircle,
  FaLightbulb,
  FaClock,
  FaMemory,
  FaRobot,
  FaCode,
  FaExternalLinkAlt,
} from "react-icons/fa";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import api from "../api/axios";
import Button from "../components/Button";

const TABS = ["Efficiency", "Code Readability", "Edge Cases"];

const fallbackFeedback = {
  Efficiency: { score: 7, comments: ["Submit a solution to evaluate runtime."], suggestions: [] },
  "Code Readability": { score: 7, comments: ["Submit a solution to inspect style."], suggestions: [] },
  "Edge Cases": { score: 7, comments: ["Submit a solution to verify boundary guards."], suggestions: [] },
  complexity: { time: "O(n)", space: "O(n)", bestTime: "O(n)", bestSpace: "O(1)" },
  lineFeedback: [],
  learningTips: [],
  summary: "Select a submission to inspect its AI + rule-based code review.",
  testResults: [],
  overallScore: 7,
};

const AIFeedback = ({ submissionId: propSubmissionId, embedded = false }) => {
  const { submissionId: paramSubmissionId } = useParams();
  const navigate = useNavigate();

  const [recentList, setRecentList] = useState([]);
  const [selectedId, setSelectedId] = useState(
    propSubmissionId || paramSubmissionId || null
  );
  const [feedbackData, setFeedbackData] = useState(null);
  const [submissionMeta, setSubmissionMeta] = useState(null);
  const [problemMeta, setProblemMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingList, setLoadingList] = useState(!embedded);
  const [activeTab, setActiveTab] = useState(TABS[0]);

  useEffect(() => {
    if (propSubmissionId) setSelectedId(propSubmissionId);
    else if (paramSubmissionId) setSelectedId(paramSubmissionId);
  }, [propSubmissionId, paramSubmissionId]);

  useEffect(() => {
    if (embedded) return;
    setLoadingList(true);
    api
      .get("/ai-feedback")
      .then((res) => {
        const list = res.data || [];
        setRecentList(list);
        if (!selectedId && list.length > 0) {
          setSelectedId(list[0]._id);
        }
      })
      .catch(() => setRecentList([]))
      .finally(() => setLoadingList(false));
  }, [embedded]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!selectedId) return;
    setLoading(true);
    api
      .get(`/ai-feedback/${selectedId}`)
      .then((res) => {
        setFeedbackData(res.data?.feedback || null);
        setSubmissionMeta(res.data?.submission || null);
        setProblemMeta(res.data?.problem || null);
      })
      .catch(() => setFeedbackData(null))
      .finally(() => setLoading(false));
  }, [selectedId]);

  const displayFeedback = feedbackData || fallbackFeedback;
  const safeScore = (key) =>
    displayFeedback[key]?.score ?? fallbackFeedback[key].score;
  const overallScore =
    displayFeedback.overallScore ??
    Math.round(
      (safeScore("Efficiency") +
        safeScore("Code Readability") +
        safeScore("Edge Cases")) /
        3
    );
  const radarData = TABS.map((t) => ({ metric: t, value: safeScore(t) }));
  const currentTab = displayFeedback[activeTab] || fallbackFeedback[activeTab];

  const reportBody = (
    <div className="space-y-5">
      {loading ? (
        <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-10 text-center text-sm text-stone-500 animate-pulse">
          Running code review &amp; complexity analysis...
        </div>
      ) : (
        <>
          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 shadow-editorial">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-ember-100 dark:bg-ember-900/30 text-ember-600 dark:text-ember-400 flex items-center justify-center">
                  <FaTrophy />
                </div>
                <div>
                  <h2 className="font-extrabold text-base text-stone-900 dark:text-cream-50">
                    {problemMeta?.title
                      ? `${problemMeta.title} — Code Review`
                      : "AI + Rule-Based Review"}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {submissionMeta
                      ? `${submissionMeta.language} · ${submissionMeta.status}`
                      : "Dynamic complexity, readability & edge-case evaluation"}
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-2xl font-extrabold text-ember-600 dark:text-ember-400">
                  {overallScore}/10
                </span>
                <p className="text-[11px] uppercase tracking-wider font-semibold text-stone-500 dark:text-stone-400">
                  Overall Score
                </p>
              </div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-cream-200 dark:bg-obsidian-800 overflow-hidden">
              <div
                className="h-full bg-ember-600 dark:bg-ember-500 rounded-full transition-all duration-500"
                style={{ width: `${overallScore * 10}%` }}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 shadow-editorial">
              <div className="flex items-center gap-2 text-ember-600 dark:text-ember-400 text-xs font-bold uppercase tracking-wider mb-2">
                <FaClock /> Time Complexity
              </div>
              <p className="text-xl font-mono font-extrabold text-stone-900 dark:text-cream-50">
                {displayFeedback.complexity?.time || "O(n)"}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                Optimal target: {displayFeedback.complexity?.bestTime || problemMeta?.optimalTime || "O(n)"}
              </p>
            </div>

            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 shadow-editorial">
              <div className="flex items-center gap-2 text-ember-600 dark:text-ember-400 text-xs font-bold uppercase tracking-wider mb-2">
                <FaMemory /> Space Complexity
              </div>
              <p className="text-xl font-mono font-extrabold text-stone-900 dark:text-cream-50">
                {displayFeedback.complexity?.space || "O(1)"}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                Optimal target: {displayFeedback.complexity?.bestSpace || problemMeta?.optimalSpace || "O(1)"}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-4">
            <div className="md:col-span-5 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 shadow-editorial h-64">
              <h3 className="text-sm font-bold text-stone-900 dark:text-cream-50 mb-1">
                Score Breakdown
              </h3>
              <ResponsiveContainer width="100%" height="90%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#D4BEA2" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                  <Radar
                    dataKey="value"
                    stroke="#EA580C"
                    fill="#F97316"
                    fillOpacity={0.45}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="md:col-span-7 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 shadow-editorial">
              <div className="flex gap-2 mb-4 flex-wrap">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      activeTab === tab
                        ? "bg-ember-600 text-white"
                        : "bg-cream-200 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center mb-3 pb-2 border-b border-cream-200 dark:border-obsidian-800">
                <span className="font-bold text-sm text-stone-900 dark:text-cream-50">
                  {activeTab}
                </span>
                <span className="font-mono font-bold text-ember-600 dark:text-ember-400">
                  {currentTab.score}/10
                </span>
              </div>

              <ul className="space-y-2 mb-4 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                {(currentTab.comments || []).map((c, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <FaCheckCircle className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              {currentTab.suggestions?.length > 0 && (
                <>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                    Suggestions
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                    {currentTab.suggestions.map((s, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <FaLightbulb className="text-amber-500 mt-0.5 shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          {(displayFeedback.lineFeedback?.length > 0 ||
            displayFeedback.learningTips?.length > 0) && (
            <div className="grid md:grid-cols-2 gap-4">
              {displayFeedback.lineFeedback?.length > 0 && (
                <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 shadow-editorial">
                  <h3 className="text-sm font-bold text-stone-900 dark:text-cream-50 mb-3">
                    Line-by-Line Notes
                  </h3>
                  <div className="space-y-2">
                    {displayFeedback.lineFeedback.map((l, i) => (
                      <div
                        key={i}
                        className="text-xs bg-cream-100 dark:bg-obsidian-850 p-2.5 rounded-lg border border-cream-200 dark:border-obsidian-800"
                      >
                        <span className="font-mono font-bold text-ember-600 dark:text-ember-400 mr-2">
                          L{l.line}:
                        </span>
                        <span className="text-stone-700 dark:text-stone-300">
                          {l.message}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {displayFeedback.learningTips?.length > 0 && (
                <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 shadow-editorial">
                  <h3 className="text-sm font-bold text-stone-900 dark:text-cream-50 mb-3">
                    Key Takeaways
                  </h3>
                  <ul className="list-disc ml-4 space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                    {displayFeedback.learningTips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="bg-ember-50 dark:bg-ember-900/20 border-l-4 border-ember-600 dark:border-ember-500 p-5 rounded-r-2xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ember-700 dark:text-ember-300 mb-1">
              Reviewer Summary
            </h3>
            <p className="text-sm text-stone-800 dark:text-cream-100 leading-relaxed">
              {displayFeedback.summary}
            </p>
          </div>

          {!embedded && submissionMeta?.code && (
            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl overflow-hidden shadow-editorial">
              <div className="px-5 py-3 border-b border-cream-200 dark:border-obsidian-800 flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 flex items-center gap-2">
                  <FaCode /> Submitted Solution
                </span>
                <div className="flex items-center gap-3">
                  {problemMeta?.externalUrl && (
                    <a
                      href={problemMeta.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-ember-600 dark:text-ember-400 hover:underline inline-flex items-center gap-1"
                    >
                      LeetCode <FaExternalLinkAlt className="text-[10px]" />
                    </a>
                  )}
                  {problemMeta?._id && (
                    <button
                      onClick={() => navigate(`/simulator/${problemMeta._id}`)}
                      className="text-xs font-bold text-ember-600 dark:text-ember-400 hover:underline"
                    >
                      Open in Simulator →
                    </button>
                  )}
                </div>
              </div>
              <pre className="p-5 font-mono text-xs sm:text-sm overflow-x-auto bg-obsidian-950 text-cream-100">
                <code>{submissionMeta.code}</code>
              </pre>
            </div>
          )}
        </>
      )}
    </div>
  );

  if (embedded) return reportBody;

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-obsidian-950 py-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-1">
              Code Quality &amp; Complexity
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight flex items-center gap-3">
              <FaRobot className="text-ember-600 dark:text-ember-400 text-2xl" />
              AI Review Hub
            </h1>
          </div>
          <Button onClick={() => navigate("/simulator")}>New Submission</Button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 shadow-editorial h-fit">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-4">
              Recent Submissions
            </h2>
            {loadingList ? (
              <p className="text-xs text-stone-500 animate-pulse">Loading...</p>
            ) : recentList.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-stone-500 dark:text-stone-400 mb-4">
                  Submit code in the simulator to inspect AI feedback here.
                </p>
                <Button onClick={() => navigate("/simulator")}>Launch Simulator</Button>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
                {recentList.map((item) => {
                  const active = selectedId === item._id;
                  return (
                    <button
                      key={item._id}
                      onClick={() => {
                        setSelectedId(item._id);
                        navigate(`/feedback/${item._id}`, { replace: true });
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                        active
                          ? "bg-ember-50 dark:bg-ember-900/25 border-ember-500"
                          : "bg-cream-100/60 dark:bg-obsidian-850 border-cream-200 dark:border-obsidian-800 hover:border-ember-400"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-bold text-sm text-stone-900 dark:text-cream-50 truncate">
                          {item.problemTitle}
                        </p>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                            item.passed
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                          }`}
                        >
                          {item.passed ? "Accepted" : "Attempted"}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                        {item.language} · {new Date(item.createdAt).toLocaleDateString()}
                        {item.score ? ` · ${item.score}%` : ""}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            {selectedId ? (
              reportBody
            ) : (
              <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-12 text-center text-stone-500 dark:text-stone-400">
                Select a submission from the left to view its review.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIFeedback;
