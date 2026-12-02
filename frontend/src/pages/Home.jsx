import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Card from "../components/Card";
import Button from "../components/Button";
import {
  FaCode,
  FaRobot,
  FaChartLine,
  FaStopwatch,
  FaCheckCircle,
  FaArrowRight,
  FaTrophy,
  FaRoute,
  FaPlay,
} from "react-icons/fa";
import { motion } from "framer-motion";

const PREVIEW_SNIPPETS = {
  javascript: {
    label: "JavaScript",
    problem: "Two Sum · Arrays & Hashing",
    time: "O(n)",
    space: "O(n)",
    score: "9.4 / 10",
    code: `function solution(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`,
    note: "Optimal single-pass hash lookup. All 2/2 test cases passed in 14ms.",
  },
  python: {
    label: "Python",
    problem: "Longest Substring · Sliding Window",
    time: "O(n)",
    space: "O(min(n, m))",
    score: "9.6 / 10",
    code: `def solution(s):
    last_seen = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best`,
    note: "Clean sliding-window invariant with zero redundant character scans.",
  },
  cpp: {
    label: "C++17",
    problem: "House Robber · Dynamic Programming",
    time: "O(n)",
    space: "O(1)",
    score: "9.8 / 10",
    code: `int solution(vector<int> nums) {
    int prev2 = 0, prev1 = 0;
    for (int money : nums) {
        int curr = max(prev1, prev2 + money);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
    note: "Constant-space DP state compression replaces O(n) table allocation.",
  },
};

const TRACKS = [
  { name: "Arrays & Hashing", label: "Arrays & Hashing", count: "26+ Problems", pattern: "Hash Map, Prefix Sum, Matrix" },
  { name: "Two Pointers", label: "Two Pointers & Sliding Window", count: "34+ Problems", pattern: "Converging Pointers, Window" },
  { name: "Stack & Monotonic Stack", label: "Stack & Binary Search", count: "36+ Problems", pattern: "Monotonic Stack, Rotated Search" },
  { name: "Trees & BST", label: "Linked Lists & Trees", count: "46+ Problems", pattern: "DFS, BFS, BST, LCA" },
  { name: "Graphs", label: "Graphs & Backtracking", count: "50+ Problems", pattern: "Topo Sort, Dijkstra, Subsets" },
  { name: "1D Dynamic Programming", label: "Dynamic Programming & Greedy", count: "66+ Problems", pattern: "1D/2D DP, Intervals, Bits" },
];

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [previewLang, setPreviewLang] = useState("javascript");

  const activePreview = PREVIEW_SNIPPETS[previewLang];

  const platformPillars = [
    {
      title: "350+ DSA Sheet",
      description:
        "Master 350+ curated interview questions grouped by pattern (Blind 75, NeetCode 150, Top Interview) with direct LeetCode redirects.",
      link: "/problems",
      badge: "LeetCode Links",
      icon: <FaCode />,
    },
    {
      title: "Mock Interview Mode",
      description:
        "Practice under real interview pressure with configurable countdown timers, topic filtering, controlled hints, and session scorecards.",
      link: user ? "/interview" : "/register",
      badge: "Timed Sessions",
      icon: <FaStopwatch />,
    },
    {
      title: "AI + Rule Code Review",
      description:
        "Receive structured feedback on time/space complexity, readability, edge-case coverage, and line-by-line improvement suggestions.",
      link: user ? "/feedback" : "/login",
      badge: "Instant Review",
      icon: <FaRobot />,
    },
    {
      title: "Skill & Path Analytics",
      description:
        "Track topic accuracy over time, spot weak algorithmic patterns automatically, and follow your structured DSA roadmap.",
      link: user ? "/skills" : "/paths",
      badge: "Progress Maps",
      icon: <FaChartLine />,
    },
  ];

  return (
    <div id="home" className="bg-cream-100 dark:bg-obsidian-950 text-stone-900 dark:text-cream-50">
      {/* HERO SECTION */}
      <section className="relative bg-editorial-grid border-b border-cream-300 dark:border-obsidian-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ember-100 dark:bg-ember-900/30 border border-ember-200 dark:border-ember-800/60 text-ember-700 dark:text-ember-300 text-xs font-bold tracking-wide uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-ember-600 dark:bg-ember-400" />
              Structured Interview Prep Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-900 dark:text-cream-50 leading-[1.08]">
              Practice coding interviews with{" "}
              <span className="font-serif italic font-normal text-ember-600 dark:text-ember-400">
                clarity &amp; rigor
              </span>
              .
            </h1>

            <p className="mt-6 text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl">
              Follow our 350+ question Pattern-First DSA Sheet with one-click redirects
              to LeetCode, execute code in four languages inside the simulator, and
              receive instant complexity &amp; edge-case feedback.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                onClick={() => navigate("/problems")}
                className="px-7 py-3.5 text-sm sm:text-base"
              >
                <span>Explore 350+ DSA Sheet</span>
                <FaArrowRight className="text-xs" />
              </Button>
              <Button
                variant="secondary"
                onClick={() => navigate(user ? "/dashboard" : "/register")}
                className="px-6 py-3.5 text-sm sm:text-base"
              >
                {user ? "Open Dashboard" : "Start Practicing Free"}
              </Button>
            </div>

            <div className="mt-10 pt-8 border-t border-cream-300 dark:border-obsidian-800 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="text-2xl font-extrabold text-stone-900 dark:text-cream-50">
                  350+
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  LeetCode DSA Sheet
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-ember-600 dark:text-ember-400">
                  4
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  JS, Python, Java, C++
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-stone-900 dark:text-cream-50">
                  19
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  Core DSA Patterns
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interactive Live Code Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl shadow-editorial-lg overflow-hidden">
              <div className="px-4 py-3 bg-cream-200/70 dark:bg-obsidian-850 border-b border-cream-300 dark:border-obsidian-700 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-ember-500" />
                  <span className="text-xs font-semibold text-stone-700 dark:text-stone-300 font-mono">
                    {activePreview.problem}
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-cream-100 dark:bg-obsidian-900 p-1 rounded-lg border border-cream-300 dark:border-obsidian-700">
                  {Object.entries(PREVIEW_SNIPPETS).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() => setPreviewLang(key)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                        previewLang === key
                          ? "bg-ember-600 text-white"
                          : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-cream-50"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <pre className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto bg-obsidian-950 text-cream-100">
                <code>{activePreview.code}</code>
              </pre>

              <div className="p-4 sm:p-5 bg-cream-50 dark:bg-obsidian-900 border-t border-cream-300 dark:border-obsidian-700 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FaCheckCircle className="text-emerald-600 dark:text-emerald-400" />
                    <span className="text-sm font-bold text-stone-900 dark:text-cream-50">
                      Accepted · Optimal Complexity
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-cream-200 dark:bg-obsidian-800 text-xs font-mono font-semibold text-stone-800 dark:text-cream-100">
                      Time: {activePreview.time}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-cream-200 dark:bg-obsidian-800 text-xs font-mono font-semibold text-stone-800 dark:text-cream-100">
                      Space: {activePreview.space}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-ember-100 dark:bg-ember-900/40 text-xs font-bold text-ember-700 dark:text-ember-300">
                      {activePreview.score}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2 border-t border-cream-200 dark:border-obsidian-800">
                  <p className="text-xs text-stone-600 dark:text-stone-400">
                    {activePreview.note}
                  </p>
                  <button
                    onClick={() => navigate(user ? "/simulator" : "/problems")}
                    className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-ember-600 dark:text-ember-400 hover:underline"
                  >
                    <FaPlay className="text-[10px]" /> Try live
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CORE PLATFORM PILLARS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-2">
              Complete Workbench
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-cream-50">
              Everything you need to train like an engineer
            </h2>
          </div>
          <Link
            to="/problems"
            className="text-sm font-semibold text-ember-600 dark:text-ember-400 hover:underline inline-flex items-center gap-1.5"
          >
            Browse 350+ DSA Sheet <FaArrowRight className="text-xs" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {platformPillars.map((pillar) => (
            <Card
              key={pillar.title}
              title={pillar.title}
              description={pillar.description}
              icon={pillar.icon}
              badge={pillar.badge}
              onClick={() => navigate(pillar.link)}
            />
          ))}
        </div>
      </section>

      {/* LEARNING PATHS PREVIEW */}
      <section className="bg-cream-200/50 dark:bg-obsidian-900/60 border-y border-cream-300 dark:border-obsidian-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-2">
                Structured Curriculum
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-cream-50">
                Pattern-based DSA Sheet tracks
              </h2>
              <p className="mt-2 text-stone-600 dark:text-stone-400 max-w-2xl text-sm sm:text-base">
                Build real intuition topic by topic across Blind 75, NeetCode 150, and
                our 350+ problem interview master sheet.
              </p>
            </div>
            <Button variant="outline" onClick={() => navigate("/paths")}>
              <FaRoute className="text-xs" /> View Full Roadmap
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRACKS.map((track, idx) => (
              <div
                key={track.name}
                onClick={() => navigate(`/problems?pattern=${encodeURIComponent(track.name)}`)}
                className="group bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 hover:border-ember-500/70 transition-all duration-200 cursor-pointer shadow-editorial"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-ember-600 dark:text-ember-400">
                    0{idx + 1} / TRACK
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cream-200 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300">
                    {track.count}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-cream-50 group-hover:text-ember-600 dark:group-hover:text-ember-400 transition-colors">
                  {track.label}
                </h3>
                <p className="mt-1.5 text-xs text-stone-500 dark:text-stone-400">
                  Key patterns: {track.pattern}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS + ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-2">
              About CodeMentor
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-cream-50">
              Built for deliberate technical interview preparation
            </h2>
            <p className="mt-4 text-stone-600 dark:text-stone-300 leading-relaxed">
              Passing technical interviews takes structured pattern recognition and honest
              feedback. Solve directly on LeetCode via our curated 350+ DSA sheet or
              write solutions inside CodeMentor&apos;s simulator to track mastery.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => navigate("/leaderboard")}>
                <FaTrophy className="text-ember-600 dark:text-ember-400" /> View Leaderboard
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-5">
            {[
              {
                step: "01",
                title: "Pick from 350+ DSA",
                desc: "Filter by pattern, Blind 75, NeetCode 150, or company tags and jump straight to LeetCode.",
              },
              {
                step: "02",
                title: "Write & Execute",
                desc: "Code in JS, Python, Java, or C++ inside the simulator or run timed mock interviews.",
              },
              {
                step: "03",
                title: "Inspect & Improve",
                desc: "Review Big-O complexity, line-by-line suggestions, and skill progression charts.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial"
              >
                <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-ember-100 dark:bg-ember-900/30 text-ember-700 dark:text-ember-300 mb-4">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-bold text-stone-900 dark:text-cream-50 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="rounded-3xl bg-stone-900 dark:bg-obsidian-900 border border-stone-800 dark:border-obsidian-700 px-8 py-14 sm:px-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-editorial-lg">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-ember-400 mb-2">
              Ready when you are
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-cream-50 tracking-tight">
              Start solving the 350+ DSA Sheet today.
            </h2>
            <p className="mt-3 text-stone-300 text-sm sm:text-base">
              Create your free account to save sheet progress, unlock mock interviews,
              track topic accuracy, and climb the leaderboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button
              onClick={() => navigate(user ? "/problems" : "/register")}
              className="px-7 py-3.5 text-sm sm:text-base"
            >
              {user ? "Open DSA Sheet" : "Create Free Account"}
            </Button>
            {!user && (
              <Link
                to="/login"
                className="px-6 py-3.5 rounded-xl border border-stone-700 text-cream-100 hover:bg-stone-800 text-sm sm:text-base font-semibold transition-colors"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
