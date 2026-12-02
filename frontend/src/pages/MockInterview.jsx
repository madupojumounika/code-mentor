import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import CodeEditor from "../components/CodeEditor";
import AIFeedback from "./AIFeedback";
import Button from "../components/Button";
import {
  FaStopwatch,
  FaPlay,
  FaUpload,
  FaLightbulb,
  FaCheckCircle,
  FaTimesCircle,
  FaFlagCheckered,
  FaExternalLinkAlt,
} from "react-icons/fa";

const MockInterview = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [problems, setProblems] = useState([]);
  const [stage, setStage] = useState("setup");

  const [category, setCategory] = useState("Mixed");
  const [difficulty, setDifficulty] = useState("Any");
  const [durationMin, setDurationMin] = useState(30);
  const [language, setLanguage] = useState(user?.preferredLanguage || "javascript");

  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(1800);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [testResults, setTestResults] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");
  const [submissionId, setSubmissionId] = useState(null);
  const [passedFinal, setPassedFinal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/problems").then((res) => setProblems(res.data || []));
  }, []);

  useEffect(() => {
    if (stage !== "active") return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setStage("summary");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [stage]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const startInterview = () => {
    const runnable = problems.filter((p) => p.testCases?.length > 0);
    const poolSource = runnable.length > 0 ? runnable : problems;
    const pool = poolSource.filter((p) => {
      const catOk = category === "Mixed" || p.category === category;
      const diffOk = difficulty === "Any" || p.difficulty === difficulty;
      return catOk && diffOk;
    });

    const chosenList = pool.length > 0 ? pool : poolSource;
    if (!chosenList.length) return;

    const picked = chosenList[Math.floor(Math.random() * chosenList.length)];
    setProblem(picked);
    setCode(picked.starterCode?.[language] || "");
    setSecondsLeft(durationMin * 60);
    setHintsUsed(0);
    setTestResults([]);
    setStatusMsg("");
    setSubmissionId(null);
    setPassedFinal(false);
    setStage("active");
  };

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    if (problem?.starterCode?.[newLang]) {
      setCode(problem.starterCode[newLang]);
    }
  };

  const handleRun = async () => {
    if (!problem) return;
    setLoading(true);
    setStatusMsg("Running sample cases...");
    try {
      const res = await api.post("/simulator/run", {
        language,
        code,
        problemId: problem._id,
      });
      const results = res.data.results || [];
      setTestResults(results);
      const passed = results.filter((r) => r.passed).length;
      setStatusMsg(`${passed}/${results.length} test cases passed.`);
    } catch (err) {
      setStatusMsg(err.response?.data?.error || "Execution failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAndFinish = async () => {
    if (!problem) return;
    setLoading(true);
    setStatusMsg("Submitting final interview solution...");
    const elapsed = durationMin * 60 - secondsLeft;
    try {
      const res = await api.post("/simulator/submit", {
        language,
        code,
        problemId: problem._id,
        mode: "interview",
        durationSeconds: elapsed,
      });
      setTestResults(res.data.results || []);
      setSubmissionId(res.data.submissionId || null);
      setPassedFinal(Boolean(res.data.passed));
      setStage("summary");
    } catch (err) {
      setStatusMsg(err.response?.data?.error || "Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  if (stage === "setup") {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-cream-100 dark:bg-obsidian-950 py-12 px-5 sm:px-8 flex items-center justify-center">
        <div className="w-full max-w-2xl bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-3xl p-8 shadow-editorial-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ember-100 dark:bg-ember-900/30 text-ember-700 dark:text-ember-300 text-xs font-bold uppercase tracking-wider mb-4">
            <FaStopwatch /> Timed Simulation
          </div>
          <h1 className="text-3xl font-extrabold text-stone-900 dark:text-cream-50">
            Mock Interview Mode
          </h1>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Practice solving an unseen problem under real interview time constraints. Your
            final submission generates a full complexity &amp; code quality scorecard.
          </p>

          <div className="mt-7 grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                Topic Focus
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50"
              >
                <option value="Mixed">Mixed (Random)</option>
                <option value="Array">Array</option>
                <option value="String">String</option>
                <option value="Stack">Stack</option>
                <option value="Binary Search">Binary Search</option>
                <option value="Dynamic Programming">Dynamic Programming</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50"
              >
                <option value="Any">Any Difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                Duration
              </label>
              <select
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50"
              >
                <option value={20}>20 Minutes (Sprint)</option>
                <option value={30}>30 Minutes (Standard)</option>
                <option value={45}>45 Minutes (Deep Dive)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sm font-semibold text-stone-500 hover:text-stone-900 dark:hover:text-cream-50"
            >
              ← Back to Dashboard
            </button>
            <Button onClick={startInterview} disabled={!problems.length} className="px-7 py-3">
              Begin Mock Interview
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === "summary") {
    const usedSec = durationMin * 60 - secondsLeft;
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-cream-100 dark:bg-obsidian-950 py-10 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-3xl p-7 shadow-editorial flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ember-600 dark:text-ember-400 mb-2">
                <FaFlagCheckered /> Interview Session Complete
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-cream-50">
                {problem?.title} — {passedFinal ? "Passed All Cases" : "Session Ended"}
              </h1>
              <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
                Time elapsed: {formatTime(usedSec)} · Hints revealed: {hintsUsed} · Language:{" "}
                {language}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              {problem?.externalUrl && (
                <a
                  href={problem.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl border border-cream-300 dark:border-obsidian-700 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                >
                  Open on LeetCode <FaExternalLinkAlt className="text-xs" />
                </a>
              )}
              <Button variant="secondary" onClick={() => setStage("setup")}>
                New Interview
              </Button>
              <Button onClick={() => navigate("/dashboard")}>Dashboard</Button>
            </div>
          </div>

          {submissionId ? (
            <AIFeedback submissionId={submissionId} embedded />
          ) : (
            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-8 text-center text-sm text-stone-500 dark:text-stone-400">
              Timer ended without a final submission. Launch another interview session
              whenever you&apos;re ready!
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-cream-100 dark:bg-obsidian-950 px-4 sm:px-6 py-4 flex flex-col gap-4">
      <div className="bg-stone-900 dark:bg-obsidian-900 text-cream-50 border border-stone-800 dark:border-obsidian-700 rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 font-mono text-lg font-extrabold text-ember-400">
            <FaStopwatch /> {formatTime(secondsLeft)}
          </span>
          <span className="text-xs text-stone-300 hidden sm:inline">
            Mock Interview · {problem?.category} · {problem?.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-stone-800 border border-stone-700 text-xs font-semibold text-cream-50"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>

          <button
            onClick={handleRun}
            disabled={loading}
            className="px-3.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <FaPlay className="text-[10px] text-ember-400" /> Run
          </button>

          <button
            onClick={handleSubmitAndFinish}
            disabled={loading}
            className="px-4 py-1.5 rounded-lg bg-ember-600 hover:bg-ember-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <FaUpload className="text-[10px]" /> Submit &amp; Finish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <div className="lg:col-span-5 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-5 sm:p-6 space-y-5 overflow-y-auto max-h-[78vh]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-ember-600 dark:text-ember-400">
              {problem?.category} · {problem?.difficulty}
            </span>
            <h1 className="text-2xl font-extrabold text-stone-900 dark:text-cream-50 mt-1">
              {problem?.title}
            </h1>
          </div>

          <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 whitespace-pre-line">
            {problem?.description}
          </p>

          {problem?.testCases?.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Sample Cases
              </h3>
              {problem.testCases.map((tc, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-xs font-mono space-y-1"
                >
                  <p>
                    <strong>Input:</strong> {tc.input}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400">
                    <strong>Expected:</strong> {tc.output}
                  </p>
                </div>
              ))}
            </div>
          )}

          {problem?.hints?.length > 0 && (
            <div className="pt-2">
              <button
                onClick={() =>
                  setHintsUsed((h) => Math.min(problem.hints.length, h + 1))
                }
                disabled={hintsUsed >= problem.hints.length}
                className="text-xs font-bold text-ember-600 dark:text-ember-400 inline-flex items-center gap-1.5 hover:underline disabled:opacity-50"
              >
                <FaLightbulb /> Reveal Hint ({hintsUsed}/{problem.hints.length})
              </button>
              {hintsUsed > 0 && (
                <ul className="mt-2.5 space-y-2 text-xs text-stone-700 dark:text-stone-300 list-disc ml-4">
                  {problem.hints.slice(0, hintsUsed).map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-4">
            <CodeEditor
              code={code}
              setCode={setCode}
              language={language}
              height="400px"
            />
          </div>

          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Live Test Output
            </p>
            {statusMsg && (
              <p className="text-sm font-bold text-stone-900 dark:text-cream-50">
                {statusMsg}
              </p>
            )}
            {testResults.map((t, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl border text-xs font-mono flex items-center justify-between gap-3 ${
                  t.passed
                    ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50"
                    : "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800/50"
                }`}
              >
                <span className="flex items-center gap-2 font-sans font-bold">
                  {t.passed ? (
                    <FaCheckCircle className="text-emerald-600" />
                  ) : (
                    <FaTimesCircle className="text-red-600" />
                  )}
                  Case #{i + 1}: {t.output}
                </span>
                <span className="text-stone-500">Expected: {t.expected}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockInterview;
