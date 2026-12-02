import Submission from "../models/Submission.js";
import { analyzeSubmission } from "../utils/analyzeSubmission.js";
import { loadProblems, findProblemById } from "../utils/problemLoader.js";

const fallbackFeedback = {
  Efficiency: { score: 7, comments: ["Fallback feedback"], suggestions: [] },
  "Code Readability": { score: 7, comments: ["Fallback feedback"], suggestions: [] },
  "Edge Cases": { score: 7, comments: ["Fallback feedback"], suggestions: [] },
  complexity: { time: "O(n)", space: "O(n)", bestTime: "O(n)", bestSpace: "O(1)" },
  lineFeedback: [],
  learningTips: [],
  summary: "AI feedback unavailable; using default analysis.",
  testResults: [],
  overallScore: 7,
};

export const getRecentFeedbacks = async (req, res) => {
  try {
    const userId = String(req.user._id);
    const submissions = await Submission.find({ userId })
      .sort({ createdAt: -1 })
      .limit(30);

    const problems = await loadProblems();
    const problemMap = new Map(problems.map((p) => [String(p._id), p]));

    const items = submissions.map((s) => {
      const prob = problemMap.get(String(s.problemId));
      return {
        _id: s._id,
        problemId: s.problemId,
        problemTitle: s.problemTitle || prob?.title || s.problemId,
        pattern: s.pattern || prob?.pattern || "",
        difficulty: s.difficulty || prob?.difficulty || "Medium",
        language: s.language,
        status: s.status,
        passed: s.passed,
        score: s.score ?? (s.feedback?.overallScore ? s.feedback.overallScore * 10 : 0),
        summary: s.feedback?.summary || "",
        createdAt: s.createdAt,
      };
    });

    res.json(items);
  } catch (err) {
    console.error("getRecentFeedbacks error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

export const getAIFeedback = async (req, res) => {
  try {
    const { submissionId } = req.params;

    const submission = await Submission.findById(submissionId);
    if (!submission) return res.status(404).json({ error: "Submission not found" });

    const foundProblem = await findProblemById(submission.problemId);
    const problem = foundProblem || {
      _id: submission.problemId,
      title: submission.problemTitle || submission.problemId,
      difficulty: submission.difficulty || "Medium",
      category: "DSA",
      pattern: submission.pattern || "General",
      optimalTime: "O(n)",
      optimalSpace: "O(1)",
    };

    let feedback = submission.feedback;

    if (!feedback) {
      try {
        feedback = await analyzeSubmission({
          problem,
          submission,
          testResults: submission.testResults || [],
        });
        submission.feedback = feedback;
        submission.score = Math.round(((feedback.overallScore || 7) / 10) * 100);
        await submission.save();
      } catch (err) {
        console.error("Feedback generation failed:", err.message);
        feedback = fallbackFeedback;
      }
    }

    res.json({
      submissionId,
      problem: {
        _id: problem._id,
        title: problem.title,
        difficulty: problem.difficulty,
        category: problem.category,
        pattern: problem.pattern,
        optimalTime: problem.optimalTime,
        optimalSpace: problem.optimalSpace,
        externalUrl: problem.externalUrl,
        platform: problem.platform,
      },
      submission: {
        _id: submission._id,
        language: submission.language,
        code: submission.code,
        status: submission.status,
        passed: submission.passed,
        execTimeMs: submission.execTimeMs,
        createdAt: submission.createdAt,
      },
      feedback,
    });
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({ error: "Server error", feedback: fallbackFeedback });
  }
};
