import Submission from "../models/Submission.js";
import User from "../models/User.js";
import { loadProblems } from "../utils/problemLoader.js";

const toDateKey = (dateInput) =>
  new Date(dateInput).toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  });

const isSolvedProblem = (p, solvedSet) =>
  solvedSet.has(String(p._id || "")) || solvedSet.has(String(p.slug || ""));

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user?._id?.toString() || "guest";
    const user = req.user?._id
      ? await User.findById(req.user._id).select("-password")
      : null;

    const submissions = await Submission.find({ userId }).sort({ createdAt: -1 });
    const allProblems = await loadProblems();

    const problemMap = new Map();
    for (const p of allProblems) {
      if (p._id) problemMap.set(String(p._id), p);
      if (p.slug) problemMap.set(String(p.slug), p);
    }

    const solvedProblemSet = new Set([
      ...(user?.solvedProblemIds || []).map(String),
      ...submissions.filter((s) => s.passed).map((s) => String(s.problemId)),
    ]);

    // Count unique solved problems matched cleanly against catalog
    const uniqueSolvedCount = allProblems.filter((p) =>
      isSolvedProblem(p, solvedProblemSet)
    ).length;
    const problemsSolved = Math.max(uniqueSolvedCount, solvedProblemSet.size);

    const avgScore = submissions.length
      ? Math.round(
          (submissions.filter((s) => s.passed).length / submissions.length) * 100
        )
      : 0;

    const patternScores = {};
    const skillHistory = {};
    const dailyMap = {};
    const languageMap = {};

    submissions.forEach((s) => {
      const date = toDateKey(s.createdAt);
      if (!dailyMap[date]) {
        dailyMap[date] = { submissions: 0, accepted: 0, scoreSum: 0 };
      }
      dailyMap[date].submissions += 1;
      if (s.passed) dailyMap[date].accepted += 1;
      dailyMap[date].scoreSum += Number(s.score || (s.passed ? 85 : 40));

      const lang = String(s.language || "javascript").toLowerCase();
      if (!languageMap[lang]) {
        languageMap[lang] = { language: lang, total: 0, passed: 0 };
      }
      languageMap[lang].total += 1;
      if (s.passed) languageMap[lang].passed += 1;

      if (!s.pattern) return;

      if (!patternScores[s.pattern]) {
        patternScores[s.pattern] = { total: 0, correct: 0 };
      }
      patternScores[s.pattern].total += 1;
      if (s.passed) patternScores[s.pattern].correct += 1;

      if (!skillHistory[s.pattern]) {
        skillHistory[s.pattern] = {};
      }
      if (!skillHistory[s.pattern][date]) {
        skillHistory[s.pattern][date] = { total: 0, correct: 0 };
      }
      skillHistory[s.pattern][date].total += 1;
      if (s.passed) skillHistory[s.pattern][date].correct += 1;
    });

    const skills = Object.entries(patternScores).map(([pattern, data]) => {
      const score = Math.round((data.correct / data.total) * 100);
      let level = "Strong";
      if (score < 60) level = "Weak";
      else if (score < 80) level = "Needs Improvement";

      const history = Object.entries(skillHistory[pattern] || {})
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([date, val]) => ({
          date,
          score: Math.round((val.correct / val.total) * 100),
        }));

      return {
        name: pattern,
        score,
        level,
        attempts: data.total,
        passed: data.correct,
        history,
      };
    });

    // 14-day timeline for AreaChart
    const dailyActivity = [];
    for (let i = 13; i >= 0; i -= 1) {
      const d = new Date(Date.now() - i * 86400000);
      const key = toDateKey(d);
      const entry = dailyMap[key] || { submissions: 0, accepted: 0, scoreSum: 0 };
      dailyActivity.push({
        date: key,
        label: d.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          timeZone: "Asia/Kolkata",
        }),
        submissions: entry.submissions,
        accepted: entry.accepted,
        avgScore: entry.submissions
          ? Math.round(entry.scoreSum / entry.submissions)
          : 0,
      });
    }

    // 84-day (12-week) consistency heatmap
    const heatmap = [];
    for (let i = 83; i >= 0; i -= 1) {
      const d = new Date(Date.now() - i * 86400000);
      const key = toDateKey(d);
      const entry = dailyMap[key];
      heatmap.push({
        date: key,
        count: entry ? entry.submissions : 0,
        accepted: entry ? entry.accepted : 0,
      });
    }

    // Language breakdown
    const LANG_LABELS = {
      javascript: "JavaScript",
      python: "Python",
      java: "Java",
      cpp: "C++",
    };
    const languageStats = Object.values(languageMap).map((item) => ({
      ...item,
      label: LANG_LABELS[item.language] || item.language,
      accuracy: item.total ? Math.round((item.passed / item.total) * 100) : 0,
    }));

    // Difficulty breakdown across full catalog
    const difficultyStats = ["Easy", "Medium", "Hard"].map((diff) => {
      const bucket = allProblems.filter((p) => p.difficulty === diff);
      const solved = bucket.filter((p) => isSolvedProblem(p, solvedProblemSet)).length;
      return {
        difficulty: diff,
        solved,
        total: bucket.length,
        percent: bucket.length ? Math.round((solved / bucket.length) * 100) : 0,
      };
    });

    // Sheet mastery breakdown
    const trackedSheets = [
      "All 300+ DSA",
      "Blind 75",
      "NeetCode 150",
      "Striver SDE",
      "LeetCode Top 150",
    ];
    const sheetProgress = trackedSheets.map((sheet) => {
      const bucket =
        sheet === "All 300+ DSA"
          ? allProblems
          : allProblems.filter((p) => (p.sheets || []).includes(sheet));
      const solved = bucket.filter((p) => isSolvedProblem(p, solvedProblemSet)).length;
      return {
        sheet,
        solved,
        total: bucket.length,
        percent: bucket.length ? Math.round((solved / bucket.length) * 100) : 0,
      };
    });

    const weakAreas = skills
      .filter((skill) => skill.level !== "Strong")
      .map((skill) => skill.name);

    const recentActivity = submissions.slice(0, 8).map((s) => {
      const prob = problemMap.get(String(s.problemId));
      return {
        submissionId: s._id,
        problemId: s.problemId,
        slug: prob?.slug || s.problemId,
        problemTitle: s.problemTitle || prob?.title || s.problemId,
        pattern: s.pattern || prob?.pattern || "DSA",
        language: s.language || "javascript",
        difficulty: s.difficulty || prob?.difficulty || "Medium",
        status: s.passed ? "Accepted" : "Attempted",
        score: s.score || 0,
        createdAt: s.createdAt,
      };
    });

    const upcomingChallenges = allProblems
      .filter((p) => !isSolvedProblem(p, solvedProblemSet))
      .slice(0, 5)
      .map((p) => ({
        _id: p._id || p.slug,
        slug: p.slug,
        title: p.title,
        difficulty: p.difficulty,
        category: p.category,
        pattern: p.pattern,
        platform: p.platform,
        externalUrl: p.externalUrl,
      }));

    const practiceRecommendations = weakAreas
      .map((area) => {
        const recommendedProblem = allProblems.find(
          (p) => p.pattern === area && !isSolvedProblem(p, solvedProblemSet)
        );
        return recommendedProblem
          ? {
              problemId: recommendedProblem._id || recommendedProblem.slug,
              slug: recommendedProblem.slug,
              title: recommendedProblem.title,
              pattern: area,
              difficulty: recommendedProblem.difficulty,
              externalUrl: recommendedProblem.externalUrl,
              description: `Recommended ${area} problem to sharpen your accuracy.`,
            }
          : null;
      })
      .filter(Boolean);

    const patternGroups = Array.from(
      new Set(allProblems.map((p) => p.pattern).filter(Boolean))
    );
    const learningPaths = patternGroups.map((pattern) => {
      const trackProblems = allProblems.filter((p) => p.pattern === pattern);
      const solvedCount = trackProblems.filter((p) =>
        isSolvedProblem(p, solvedProblemSet)
      ).length;
      const nextProblem = trackProblems.find(
        (p) => !isSolvedProblem(p, solvedProblemSet)
      );
      return {
        category: pattern,
        total: trackProblems.length,
        solved: solvedCount,
        percent: trackProblems.length
          ? Math.round((solvedCount / trackProblems.length) * 100)
          : 0,
        nextProblemId:
          nextProblem?._id || nextProblem?.slug || trackProblems[0]?._id || trackProblems[0]?.slug || null,
        nextProblemTitle: nextProblem?.title || "Completed!",
      };
    });

    // Global rank snapshot
    let rank = null;
    let totalUsers = null;
    if (user) {
      totalUsers = await User.countDocuments();
      const higherCount = await User.countDocuments({
        totalScore: { $gt: user.totalScore || 0 },
      });
      rank = higherCount + 1;
    }

    res.json({
      problemsSolved,
      solvedProblemIds: Array.from(solvedProblemSet),
      bookmarkedProblemIds: user?.bookmarkedProblemIds || [],
      revisionProblemIds: user?.revisionProblemIds || [],
      problemNotes: user?.problemNotes || [],
      totalProblems: allProblems.length,
      totalSubmissions: submissions.length,
      avgScore,
      totalScore: user?.totalScore || 0,
      streak: user?.streak || 0,
      rank,
      totalUsers,
      weakAreas,
      recentActivity,
      upcomingChallenges,
      skills,
      dailyActivity,
      heatmap,
      languageStats,
      difficultyStats,
      sheetProgress,
      practiceRecommendations,
      learningPaths,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
