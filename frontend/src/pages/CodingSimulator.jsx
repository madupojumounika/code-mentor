import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaPlay,
  FaUpload,
  FaUndo,
  FaLightbulb,
  FaCheckCircle,
  FaTimesCircle,
  FaChevronLeft,
  FaChevronRight,
  FaHistory,
  FaBookOpen,
  FaExternalLinkAlt,
  FaSearch,
} from "react-icons/fa";
import CodeEditor from "../components/CodeEditor";
import AIFeedback from "./AIFeedback";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { buildDSA300Catalog, mergeCatalogWithRemote } from "../data/dsa300Catalog";
import { runJsLocallyInBrowser } from "../utils/browserJsRunner";

const DEFAULT_CODE = {
  javascript: `function solution(...args) {\n  // Write your solution here\n  return args;\n}`,
  python: `def solution(*args):\n    # Write your solution here\n    return args`,
  java: `public static Object solution(Object... args) {\n    // Write your solution here\n    return args;\n}`,
  cpp: `auto solution(vector<int> args) {\n    // Write your solution here\n    return args;\n}`,
};

const DIFFICULTY_BADGE = {
  Easy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
  Medium: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  Hard: "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300",
};

const CodingSimulator = () => {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [problems, setProblems] = useState(() => buildDSA300Catalog());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [problemSearch, setProblemSearch] = useState("");
  const [language, setLanguage] = useState(user?.preferredLanguage || "javascript");
  const [code, setCode] = useState(DEFAULT_CODE.javascript);

  const [leftTab, setLeftTab] = useState("description");
  const [resultTab, setResultTab] = useState("tests");
  const [showHints, setShowHints] = useState(false);

  const [useCustomInput, setUseCustomInput] = useState(false);
  const [customInput, setCustomInput] = useState("");

  const [output, setOutput] = useState("");
  const [testResults, setTestResults] = useState([]);
  const [submissionId, setSubmissionId] = useState(null);
  const [problemSubmissions, setProblemSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorLine, setErrorLine] = useState(null);

  const currentProblem = problems[currentIndex];
  const currentKey = currentProblem
    ? String(currentProblem._id || currentProblem.slug)
    : "";

  // Merge backend MongoDB problems with full 353-problem DSA catalog
  useEffect(() => {
    const fetchProblems = async () => {
      let merged = buildDSA300Catalog();
      try {
        const res = await api.get("/problems");
        merged = mergeCatalogWithRemote(res.data || []);
      } catch {
        // retain local 353 catalog
      }

      setProblems(merged);

      if (problemId && merged.length > 0) {
        const normParam = String(problemId).trim().toLowerCase();
        const foundIdx = merged.findIndex(
          (p) =>
            String(p._id || "") === String(problemId) ||
            String(p.slug || "").toLowerCase() === normParam ||
            String(p.title || "").trim().toLowerCase() === normParam
        );
        if (foundIdx !== -1) setCurrentIndex(foundIdx);
      }
    };
    fetchProblems();
  }, [problemId]);

  // Reset editor when problem or language changes
  useEffect(() => {
    if (!currentProblem) return;

    const starter =
      currentProblem.starterCode?.[language] || DEFAULT_CODE[language];

    setCode(starter);
    setOutput("");
    setTestResults([]);
    setSubmissionId(null);
    setErrorLine(null);
    setShowHints(false);
    if (currentProblem.testCases?.[0]?.input) {
      setCustomInput(currentProblem.testCases[0].input);
    } else {
      setCustomInput("");
    }
  }, [language, currentIndex, currentProblem]);

  const loadProblemSubmissions = async (pid) => {
    if (!pid) return;
    try {
      const res = await api.get(`/simulator/submissions?problemId=${pid}`);
      setProblemSubmissions(res.data || []);
    } catch {
      setProblemSubmissions([]);
    }
  };

  useEffect(() => {
    if (currentKey) {
      loadProblemSubmissions(currentKey);
    }
  }, [currentKey]);

  const filteredSelectorProblems = useMemo(() => {
    const q = problemSearch.trim().toLowerCase();
    if (!q) return problems.map((p, idx) => ({ p, idx }));
    return problems
      .map((p, idx) => ({ p, idx }))
      .filter(
        ({ p }) =>
          p.title.toLowerCase().includes(q) ||
          (p.pattern || "").toLowerCase().includes(q) ||
          (p.slug || "").toLowerCase().includes(q)
      );
  }, [problems, problemSearch]);

  const simplifyError = (err) => {
    setErrorLine(null);
    if (!err) return "Runtime Error";

    const msg = String(err);
    const lines = msg.split("\n").filter(Boolean);
    let line = null;

    if (language === "javascript") {
      const match = msg.match(/solution\.js:(\d+)/) || msg.match(/:(\d+):\d+/);
      if (match) line = parseInt(match[1], 10);
    } else if (language === "python") {
      const m = msg.match(/line (\d+)/i);
      if (m) line = +m[1];
    } else if (language === "java") {
      const m = msg.match(/:(\d+):/);
      if (m) line = +m[1];
    } else if (language === "cpp") {
      const m = msg.match(/:(\d+):\d+:/);
      if (m) line = +m[1];
    }

    if (line) setErrorLine(line);
    const clean =
      lines.find(
        (l) =>
          l.toLowerCase().includes("error") ||
          l.toLowerCase().includes("exception")
      ) || lines[0];

    return clean ? clean.slice(0, 180) : "Runtime Error";
  };

  const buildFallbackProblemPayload = (prob) => ({
    slug: prob.slug,
    title: prob.title,
    category: prob.category,
    pattern: prob.pattern,
    difficulty: prob.difficulty,
    optimalTime: prob.optimalTime,
    optimalSpace: prob.optimalSpace,
    externalUrl: prob.externalUrl,
    testCases: prob.testCases || [],
  });

  const handleRun = async () => {
    if (!currentProblem) return;
    setLoading(true);
    setOutput("Running code...");
    setTestResults([]);
    setErrorLine(null);
    setResultTab("tests");

    try {
      const res = await api.post("/simulator/run", {
        language,
        code,
        problemId: currentKey,
        problemData: buildFallbackProblemPayload(currentProblem),
        customInput: useCustomInput ? customInput : undefined,
      });

      if (res.data.error) {
        setOutput(simplifyError(res.data.error));
        setResultTab("console");
        setLoading(false);
        return;
      }

      const results = res.data.results || [];
      setTestResults(results);

      if (results.length === 0 && res.data.message) {
        setOutput(res.data.message);
        setResultTab("console");
      } else {
        const passed = results.filter((t) => t.passed).length;
        if (useCustomInput || currentProblem.testCases?.length === 0) {
          setOutput(
            results[0]?.passed === false
              ? "Execution error — check test output below."
              : "Executed successfully."
          );
        } else {
          setOutput(
            passed === results.length
              ? `All ${results.length}/${results.length} sample test cases passed.`
              : `${passed}/${results.length} sample test cases passed.`
          );
        }
      }
    } catch (err) {
      const status = err.response?.status;
      const errMsg = String(err.response?.data?.error || err.response?.data?.message || err.message || "");
      const isMissingOnRemote = status === 404 || /problem not found/i.test(errMsg) || !err.response;

      if (isMissingOnRemote && language === "javascript") {
        const localRes = runJsLocallyInBrowser({
          code,
          testCases: currentProblem.testCases || [],
          customInput,
          useCustomInput,
          problemSlug: currentProblem.slug,
        });
        if (localRes.error) {
          setOutput(simplifyError(localRes.error));
          setResultTab("console");
        } else {
          const results = localRes.results || [];
          setTestResults(results);
          const passed = results.filter((t) => t.passed).length;
          if (useCustomInput || (currentProblem.testCases?.length || 0) === 0) {
            setOutput(
              results[0]?.passed === false
                ? "Execution error — check test output below."
                : "Executed successfully (Browser JS Runner)."
            );
          } else {
            setOutput(
              passed === results.length
                ? `All ${results.length}/${results.length} sample test cases passed (Browser JS Runner).`
                : `${passed}/${results.length} sample test cases passed (Browser JS Runner).`
            );
          }
        }
      } else if (!err.response) {
        setOutput(
          `Cannot reach backend server (${api.defaults.baseURL}). Run "cd backend && npm start" in a terminal to execute Python, Java, and C++, or switch to JavaScript for in-browser execution.`
        );
        setResultTab("console");
      } else if (isMissingOnRemote) {
        setOutput(
          `Problem "${currentProblem.title}" returned 404 from ${api.defaults.baseURL}. Restart your local backend ("cd backend && npm start") and frontend ("cd frontend && npm start"), or switch to JavaScript for instant in-browser test execution.`
        );
        setResultTab("console");
      } else {
        setOutput(simplifyError(errMsg));
        setResultTab("console");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!currentProblem) return;
    setLoading(true);
    setOutput("Evaluating submission & generating AI review...");
    setTestResults([]);
    setSubmissionId(null);
    setErrorLine(null);
    setResultTab("tests");

    try {
      const res = await api.post("/simulator/submit", {
        language,
        code,
        problemId: currentKey,
        problemData: buildFallbackProblemPayload(currentProblem),
      });

      if (res.data.error) {
        setOutput(simplifyError(res.data.error));
        setResultTab("console");
        setLoading(false);
        return;
      }

      const results = res.data.results || [];
      setTestResults(results);

      const passed = results.filter((t) => t.passed).length;
      setOutput(
        res.data.passed || (results.length > 0 && passed === results.length)
          ? `Accepted — ${passed}/${results.length || 1} checks passed.`
          : `Wrong Answer — ${passed}/${results.length} test cases passed.`
      );

      if (res.data.submissionId) {
        setSubmissionId(res.data.submissionId);
        loadProblemSubmissions(currentKey);
      }
    } catch (err) {
      const status = err.response?.status;
      const errMsg = String(err.response?.data?.error || err.response?.data?.message || err.message || "");
      const isMissingOnRemote = status === 404 || /problem not found/i.test(errMsg) || !err.response;

      if (isMissingOnRemote && language === "javascript") {
        const localRes = runJsLocallyInBrowser({
          code,
          testCases: currentProblem.testCases || [],
          customInput: "",
          useCustomInput: false,
          problemSlug: currentProblem.slug,
        });
        if (localRes.error) {
          setOutput(simplifyError(localRes.error));
          setResultTab("console");
        } else {
          const results = localRes.results || [];
          setTestResults(results);
          const passed = results.filter((t) => t.passed).length;
          setOutput(
            results.length > 0 && passed === results.length
              ? `Accepted — ${passed}/${results.length} checks passed (Browser JS Runner). Redeploy backend to persist DB submissions.`
              : `Wrong Answer — ${passed}/${results.length} test cases passed (Browser JS Runner).`
          );
        }
      } else if (!err.response) {
        setOutput(
          `Cannot reach backend server (${api.defaults.baseURL}). Run "cd backend && npm start" in a terminal to grade Python, Java, and C++, or switch to JavaScript for in-browser grading.`
        );
        setResultTab("console");
      } else if (isMissingOnRemote) {
        setOutput(
          `Problem "${currentProblem.title}" returned 404 from ${api.defaults.baseURL}. Restart your local backend ("cd backend && npm start") and frontend ("cd frontend && npm start"), or switch to JavaScript for instant in-browser grading.`
        );
        setResultTab("console");
      } else {
        setOutput(simplifyError(errMsg));
        setResultTab("console");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProblem = (idx) => {
    setCurrentIndex(idx);
    const nextProb = problems[idx];
    if (nextProb) {
      navigate(`/simulator/${nextProb._id || nextProb.slug}`, { replace: true });
    }
  };

  if (!currentProblem) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-cream-100 dark:bg-obsidian-950">
        <p className="text-sm font-semibold text-stone-500 dark:text-stone-400 animate-pulse">
          Loading Coding Simulator...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-cream-100 dark:bg-obsidian-950 px-4 sm:px-6 py-4 flex flex-col gap-4">
      {/* Top Toolbar */}
      <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleSelectProblem(currentIndex - 1)}
            disabled={currentIndex === 0}
            className="p-2 rounded-lg border border-cream-300 dark:border-obsidian-700 text-stone-700 dark:text-stone-300 hover:bg-cream-200 dark:hover:bg-obsidian-800 disabled:opacity-40"
            title="Previous problem"
          >
            <FaChevronLeft className="text-xs" />
          </button>

          <div className="relative">
            <FaSearch className="absolute left-2.5 top-2.5 text-stone-400 text-xs" />
            <input
              type="text"
              value={problemSearch}
              onChange={(e) => setProblemSearch(e.target.value)}
              placeholder="Filter 350+..."
              className="w-28 sm:w-36 pl-7 pr-2 py-1.5 rounded-lg bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-xs text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
            />
          </div>

          <select
            value={currentIndex}
            onChange={(e) => handleSelectProblem(Number(e.target.value))}
            className="px-3 py-1.5 rounded-lg bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm font-bold text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500 max-w-[220px] sm:max-w-xs"
          >
            {filteredSelectorProblems.map(({ p, idx }) => (
              <option key={p.slug || idx} value={idx}>
                {idx + 1}. {p.title} ({p.difficulty})
              </option>
            ))}
          </select>

          <button
            onClick={() => handleSelectProblem(currentIndex + 1)}
            disabled={currentIndex === problems.length - 1}
            className="p-2 rounded-lg border border-cream-300 dark:border-obsidian-700 text-stone-700 dark:text-stone-300 hover:bg-cream-200 dark:hover:bg-obsidian-800 disabled:opacity-40"
            title="Next problem"
          >
            <FaChevronRight className="text-xs" />
          </button>

          {currentProblem.externalUrl && (
            <a
              href={currentProblem.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-ember-50 dark:bg-ember-900/30 border border-ember-200 dark:border-ember-700/60 text-ember-700 dark:text-ember-300 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-ember-100 transition-colors"
            >
              Solve on LeetCode <FaExternalLinkAlt className="text-[10px]" />
            </a>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            className="px-3 py-1.5 rounded-lg bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-xs sm:text-sm font-semibold text-stone-800 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-ember-500"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>

          <button
            onClick={() =>
              setCode(currentProblem.starterCode?.[language] || DEFAULT_CODE[language])
            }
            className="px-3 py-1.5 rounded-lg border border-cream-300 dark:border-obsidian-700 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-cream-200 dark:hover:bg-obsidian-800 inline-flex items-center gap-1.5"
          >
            <FaUndo className="text-[10px]" /> Reset
          </button>

          <button
            onClick={handleRun}
            disabled={loading}
            className="px-4 py-1.5 rounded-lg bg-cream-200 hover:bg-cream-300 dark:bg-obsidian-800 dark:hover:bg-obsidian-700 text-stone-900 dark:text-cream-50 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-50 transition-colors"
          >
            <FaPlay className="text-[10px] text-ember-600 dark:text-ember-400" /> Run
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-1.5 rounded-lg bg-ember-600 hover:bg-ember-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-50 shadow-sm transition-colors"
          >
            <FaUpload className="text-[10px]" /> Submit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <div className="lg:col-span-5 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl shadow-editorial flex flex-col overflow-hidden">
          <div className="px-5 pt-3 border-b border-cream-200 dark:border-obsidian-800 flex items-center gap-4">
            <button
              onClick={() => setLeftTab("description")}
              className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 inline-flex items-center gap-1.5 transition-colors ${
                leftTab === "description"
                  ? "border-ember-600 text-ember-600 dark:text-ember-400"
                  : "border-transparent text-stone-500 dark:text-stone-400"
              }`}
            >
              <FaBookOpen /> Problem
            </button>
            <button
              onClick={() => setLeftTab("submissions")}
              className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 inline-flex items-center gap-1.5 transition-colors ${
                leftTab === "submissions"
                  ? "border-ember-600 text-ember-600 dark:text-ember-400"
                  : "border-transparent text-stone-500 dark:text-stone-400"
              }`}
            >
              <FaHistory /> History ({problemSubmissions.length})
            </button>
          </div>

          <div className="p-5 sm:p-6 overflow-y-auto max-h-[75vh] space-y-5">
            {leftTab === "description" ? (
              <>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        DIFFICULTY_BADGE[currentProblem.difficulty] ||
                        DIFFICULTY_BADGE.Medium
                      }`}
                    >
                      {currentProblem.difficulty}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-cream-200 dark:bg-obsidian-800 text-xs font-semibold text-stone-700 dark:text-stone-300">
                      {currentProblem.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-ember-100 dark:bg-ember-900/30 text-xs font-semibold text-ember-700 dark:text-ember-300">
                      {currentProblem.pattern}
                    </span>
                  </div>

                  <h1 className="text-2xl font-extrabold text-stone-900 dark:text-cream-50">
                    {currentProblem.title}
                  </h1>
                </div>

                <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 whitespace-pre-line">
                  {currentProblem.description}
                </p>

                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-stone-700 dark:text-stone-300">
                    Target Time: <strong>{currentProblem.optimalTime || "O(n)"}</strong>
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-stone-700 dark:text-stone-300">
                    Target Space: <strong>{currentProblem.optimalSpace || "O(1)"}</strong>
                  </span>
                </div>

                {currentProblem.testCases?.length > 0 ? (
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Sample Test Cases
                    </h3>
                    {currentProblem.testCases.map((t, i) => (
                      <div
                        key={i}
                        className="bg-cream-100/80 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 rounded-xl p-3.5 text-xs font-mono space-y-2"
                      >
                        <div>
                          <span className="text-stone-500 dark:text-stone-400 font-sans font-semibold">
                            Input #{i + 1}:
                          </span>
                          <pre className="mt-1 text-stone-900 dark:text-cream-100 whitespace-pre-wrap break-all">
                            {t.input}
                          </pre>
                        </div>
                        <div>
                          <span className="text-stone-500 dark:text-stone-400 font-sans font-semibold">
                            Expected Output:
                          </span>
                          <pre className="mt-1 text-emerald-700 dark:text-emerald-400 whitespace-pre-wrap break-all">
                            {t.output}
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-ember-50/70 dark:bg-ember-900/20 border border-ember-200 dark:border-ember-800/50 space-y-2">
                    <p className="text-xs font-bold text-ember-800 dark:text-ember-300 uppercase tracking-wider">
                      Interactive Sandbox IDE Mode
                    </p>
                    <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                      Write your solution in the editor, test with custom JSON inputs or
                      print statements via <strong>Run</strong>, and click{" "}
                      <strong>Submit</strong> for AI Big-O &amp; quality review—or open
                      the full LeetCode statement above.
                    </p>
                  </div>
                )}

                {currentProblem.hints?.length > 0 && (
                  <div className="border border-cream-300 dark:border-obsidian-700 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setShowHints(!showHints)}
                      className="w-full px-4 py-2.5 bg-cream-100 dark:bg-obsidian-850 flex items-center justify-between text-xs font-bold text-stone-800 dark:text-cream-100"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FaLightbulb className="text-ember-600 dark:text-ember-400" />
                        Hints ({currentProblem.hints.length})
                      </span>
                      <span>{showHints ? "Hide" : "Reveal"}</span>
                    </button>
                    {showHints && (
                      <ul className="p-4 space-y-2 text-xs text-stone-700 dark:text-stone-300 bg-cream-50 dark:bg-obsidian-900 list-disc ml-4">
                        {currentProblem.hints.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-3">
                {problemSubmissions.length === 0 ? (
                  <p className="text-sm text-stone-500 dark:text-stone-400 py-8 text-center">
                    No submissions for this problem yet.
                  </p>
                ) : (
                  problemSubmissions.map((sub) => (
                    <div
                      key={sub._id}
                      className="p-3.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs font-bold text-stone-900 dark:text-cream-50">
                          {sub.passed ? "Accepted" : "Wrong Answer"} · {sub.language}
                        </p>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                          {new Date(sub.createdAt).toLocaleString()} · Score:{" "}
                          {sub.score || 0}%
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            if (sub.language) setLanguage(sub.language);
                            setTimeout(() => setCode(sub.code || ""), 30);
                          }}
                          className="px-2.5 py-1 rounded-lg border border-cream-300 dark:border-obsidian-700 text-xs font-semibold hover:bg-cream-200 dark:hover:bg-obsidian-800"
                        >
                          Load
                        </button>
                        <button
                          onClick={() => {
                            setSubmissionId(sub._id);
                            setResultTab("feedback");
                          }}
                          className="px-2.5 py-1 rounded-lg bg-ember-600 text-white text-xs font-semibold"
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-3 sm:p-4 shadow-editorial">
            <CodeEditor
              code={code}
              setCode={setCode}
              language={language}
              height="380px"
              highlightLine={errorLine}
            />

            <div className="mt-3 pt-3 border-t border-cream-200 dark:border-obsidian-800">
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 dark:text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useCustomInput}
                    onChange={(e) => setUseCustomInput(e.target.checked)}
                    className="accent-ember-600 rounded"
                  />
                  Run with custom JSON arguments
                </label>
                {errorLine && (
                  <span className="text-xs font-mono text-red-600 dark:text-red-400">
                    Highlighted error near line {errorLine}
                  </span>
                )}
              </div>

              {useCustomInput && (
                <textarea
                  rows={2}
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder='e.g. [[2,7,11,15],9]'
                  className="mt-2 w-full p-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 font-mono text-xs text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
                />
              )}
            </div>
          </div>

          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl shadow-editorial overflow-hidden">
            <div className="px-5 pt-3 border-b border-cream-200 dark:border-obsidian-800 flex items-center gap-5">
              <button
                onClick={() => setResultTab("tests")}
                className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                  resultTab === "tests"
                    ? "border-ember-600 text-ember-600 dark:text-ember-400"
                    : "border-transparent text-stone-500 dark:text-stone-400"
                }`}
              >
                Test Results ({testResults.length})
              </button>
              <button
                onClick={() => setResultTab("console")}
                className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                  resultTab === "console"
                    ? "border-ember-600 text-ember-600 dark:text-ember-400"
                    : "border-transparent text-stone-500 dark:text-stone-400"
                }`}
              >
                Console
              </button>
              <button
                onClick={() => setResultTab("feedback")}
                className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                  resultTab === "feedback"
                    ? "border-ember-600 text-ember-600 dark:text-ember-400"
                    : "border-transparent text-stone-500 dark:text-stone-400"
                }`}
              >
                AI Code Review {submissionId ? "• Ready" : ""}
              </button>
            </div>

            <div className="p-5">
              {resultTab === "console" && (
                <pre className="p-4 rounded-xl bg-obsidian-950 text-cream-100 font-mono text-xs sm:text-sm whitespace-pre-wrap break-words">
                  {output || "Run or submit your code to inspect console output."}
                </pre>
              )}

              {resultTab === "tests" && (
                <div className="space-y-3">
                  {output && (
                    <div className="px-4 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-xs sm:text-sm font-bold text-stone-800 dark:text-cream-100">
                      {output}
                    </div>
                  )}

                  {testResults.length === 0 ? (
                    <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 py-4 text-center">
                      Click <strong>Run</strong> to execute your code or{" "}
                      <strong>Submit</strong> for full evaluation + AI review.
                    </p>
                  ) : (
                    testResults.map((t, i) => (
                      <div
                        key={i}
                        className={`p-4 rounded-xl border text-xs font-mono space-y-1.5 ${
                          t.passed
                            ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50"
                            : "bg-red-50/70 dark:bg-red-950/20 border-red-200 dark:border-red-800/50"
                        }`}
                      >
                        <div className="flex items-center justify-between font-sans">
                          <span className="font-bold flex items-center gap-1.5 text-stone-900 dark:text-cream-50">
                            {t.passed ? (
                              <FaCheckCircle className="text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <FaTimesCircle className="text-red-600 dark:text-red-400" />
                            )}
                            Case #{i + 1} · {t.status || (t.passed ? "Passed" : "Failed")}
                          </span>
                          {t.execTimeMs !== undefined && (
                            <span className="text-stone-500 dark:text-stone-400">
                              {t.execTimeMs} ms
                            </span>
                          )}
                        </div>
                        <p className="text-stone-700 dark:text-stone-300 break-all">
                          <strong>Input:</strong> {t.input}
                        </p>
                        {t.expected !== undefined && (
                          <p className="text-stone-700 dark:text-stone-300 break-all">
                            <strong>Expected:</strong> {String(t.expected)}
                          </p>
                        )}
                        {t.stdout && (
                          <p className="text-stone-600 dark:text-stone-400 break-all">
                            <strong>Stdout:</strong> {String(t.stdout)}
                          </p>
                        )}
                        <p className="text-stone-900 dark:text-cream-50 break-all">
                          <strong>Output:</strong> {String(t.output)}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {resultTab === "feedback" && (
                <div>
                  {submissionId ? (
                    <AIFeedback submissionId={submissionId} embedded />
                  ) : (
                    <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 py-6 text-center">
                      Submit your solution to unlock detailed Big-O complexity, readability,
                      and line-by-line AI feedback.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingSimulator;
