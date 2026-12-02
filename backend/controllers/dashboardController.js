import Submission from "../models/Submission.js";
import User from "../models/User.js";
import { loadProblems } from "../utils/problemLoader.js";

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user?._id?.toString() || "guest";
    const user = req.user?._id
      ? await User.findById(req.user._id).select("-password")
      : null;

    const submissions = await Submission.find({ userId }).sort({ createdAt: -1 });
    const allProblems = await loadProblems();
    const problemMap = new Map(allProblems.map((p) => [String(p._id), p]));

    const solvedProblemSet = new Set([
      ...(user?.solvedProblemIds || []).map(String),
      ...submissions.filter((s) => s.passed).map((s) => String(s.problemId)),
    ]);

    const problemsSolved = solvedProblemSet.size;

    const avgScore = submissions.length
      ? Math.round(
          (submissions.filter((s) => s.passed).length / submissions.length) * 100
        )
      : 0;

    const patternScores = {};
    const skillHistory = {};

    submissions.forEach((s) => {
      if (!s.pattern) return;

      if (!patternScores[s.pattern]) {
        patternScores[s.pattern] = { total: 0, correct: 0 };
      }

      patternScores[s.pattern].total++;
      if (s.passed) patternScores[s.pattern].correct++;

      const date = new Date(s.createdAt).toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata",
      });

      if (!skillHistory[s.pattern]) {
        skillHistory[s.pattern] = {};
      }

      if (!skillHistory[s.pattern][date]) {
        skillHistory[s.pattern][date] = { total: 0, correct: 0 };
      }

      skillHistory[s.pattern][date].total++;
      if (s.passed) skillHistory[s.pattern][date].correct++;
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
        history,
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
        problemTitle: s.problemTitle || prob?.title || s.problemId,
        language: s.language || "javascript",
        difficulty: s.difficulty || prob?.difficulty || "Medium",
        status: s.passed ? "Accepted" : "Attempted",
        score: s.score || 0,
        createdAt: s.createdAt,
      };
    });

    const upcomingChallenges = allProblems
      .filter((p) => !solvedProblemSet.has(String(p._id)))
      .slice(0, 5)
      .map((p) => ({
        _id: p._id,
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
          (p) => p.pattern === area && !solvedProblemSet.has(String(p._id))
        );

        return recommendedProblem
          ? {
              problemId: recommendedProblem._id,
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
        solvedProblemSet.has(String(p._id))
      ).length;
      const nextProblem = trackProblems.find(
        (p) => !solvedProblemSet.has(String(p._id))
      );
      return {
        category: pattern,
        total: trackProblems.length,
        solved: solvedCount,
        percent: trackProblems.length
          ? Math.round((solvedCount / trackProblems.length) * 100)
          : 0,
        nextProblemId: nextProblem?._id || trackProblems[0]?._id || null,
        nextProblemTitle: nextProblem?.title || "Completed!",
      };
    });

    res.json({
      problemsSolved,
      solvedProblemIds: Array.from(solvedProblemSet),
      bookmarkedProblemIds: user?.bookmarkedProblemIds || [],
      revisionProblemIds: user?.revisionProblemIds || [],
      problemNotes: user?.problemNotes || [],
      totalProblems: allProblems.length,
      totalSubmissions: submissions.length,
      avgScore,
      streak: user?.streak || 0,
      weakAreas,
      recentActivity,
      upcomingChallenges,
      skills,
      practiceRecommendations,
      learningPaths,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
