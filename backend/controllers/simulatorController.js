import { loadProblems, findProblemById } from "../utils/problemLoader.js";
import Submission from "../models/Submission.js";
import { runCode, runStandaloneCode } from "../utils/codeWrapper.js";
import User from "../models/User.js";
import { analyzeSubmission } from "../utils/analyzeSubmission.js";

export const getAllProblems = async (req, res) => {
  try {
    const problems = await loadProblems();
    res.json(problems);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load problems" });
  }
};

export const getProblemById = async (req, res) => {
  try {
    const problem = await findProblemById(req.params.id);
    if (!problem) return res.status(404).json({ error: "Problem not found" });
    res.json(problem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

const resolveProblem = async (problemId, problemData) => {
  const fromDb = await findProblemById(problemId);
  if (fromDb) return fromDb;
  if (problemData && problemData.title) {
    return {
      _id: String(problemId),
      slug: problemData.slug || String(problemId),
      title: problemData.title,
      category: problemData.category || "DSA",
      pattern: problemData.pattern || "General",
      difficulty: problemData.difficulty || "Medium",
      description: problemData.description || "",
      optimalTime: problemData.optimalTime || "O(n)",
      optimalSpace: problemData.optimalSpace || "O(1)",
      externalUrl: problemData.externalUrl || "",
      testCases: Array.isArray(problemData.testCases) ? problemData.testCases : [],
    };
  }
  return null;
};

export const runCodeOnly = async (req, res) => {
  try {
    const { language, code, problemId, customInput, problemData } = req.body;
    if (!language || !code || !problemId)
      return res.status(400).json({ error: "Missing fields" });

    const problem = await resolveProblem(problemId, problemData);
    if (!problem) return res.status(404).json({ error: "Problem not found" });

    const hasCustom = Boolean(customInput && customInput.trim());
    const testCasesToRun = hasCustom
      ? [{ input: customInput.trim(), output: undefined }]
      : problem.testCases || [];

    if (testCasesToRun.length === 0) {
      const standaloneResults = await runStandaloneCode({
        language,
        code,
        customInput: "",
      });
      return res.json({
        results: standaloneResults,
        aiFeedback: null,
        weakAreas: [],
      });
    }

    if (hasCustom) {
      try {
        JSON.parse(customInput.trim());
      } catch {
        const standaloneResults = await runStandaloneCode({
          language,
          code,
          customInput: customInput.trim(),
        });
        return res.json({
          results: standaloneResults,
          aiFeedback: null,
          weakAreas: [],
        });
      }
    }

    runCode(
      {
        language,
        code,
        testCases: testCasesToRun,
        problemSlug: problem.slug || "",
      },
      async (results, runtimeError) => {
      if (runtimeError) {
        return res.json({
          status: "Runtime Error",
          results: [],
          error: runtimeError,
          weakAreas: [],
          aiFeedback: null,
        });
      }

      const normalized = results.map((r) => ({
        ...r,
        passed:
          r.expected === undefined
            ? r.status !== "Runtime Error" && r.status !== "Error"
            : Boolean(r.passed),
      }));

      res.json({
        results: normalized,
        aiFeedback: null,
        weakAreas: [],
      });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Run failed" });
  }
};

export const submitCode = async (req, res) => {
  try {
    const {
      language,
      code,
      problemId,
      problemData,
      mode = "practice",
      durationSeconds = 0,
    } = req.body;
    const userId = req.user?._id;
    if (!language || !code || !problemId)
      return res.status(400).json({ error: "Missing fields" });

    const problem = await resolveProblem(problemId, problemData);
    if (!problem) return res.status(404).json({ error: "Problem not found" });

    const testCases = problem.testCases || [];

    const finalizeSubmission = async (normalized, passedFlag) => {
      const status = passedFlag ? "Accepted" : "Wrong Answer";
      const totalTime = normalized.reduce((sum, r) => sum + (r.execTimeMs || 0), 0);

      const feedback = await analyzeSubmission({
        problem,
        submission: { code, language, status },
        testResults: normalized,
      });

      const weakAreas = [];
      ["Efficiency", "Code Readability", "Edge Cases"].forEach((key) => {
        if ((feedback[key]?.score ?? 10) < 7) weakAreas.push(problem.pattern);
      });

      const scorePercent = Math.round(((feedback.overallScore || 7) / 10) * 100);

      const submission = await Submission.create({
        userId: userId ? String(userId) : "guest",
        problemId: String(problem._id),
        problemTitle: problem.title,
        language,
        code,
        status,
        passed: passedFlag,
        pattern: problem.pattern,
        difficulty: problem.difficulty,
        score: scorePercent,
        execTimeMs: totalTime,
        testResults: normalized,
        feedback,
        mode,
        durationSeconds,
      });

      let updatedSkills = [];

      if (userId) {
        const user = await User.findById(userId);
        if (user) {
          const today = new Date().toISOString().slice(0, 10);
          if (passedFlag) {
            const solvedSet = new Set(user.solvedProblemIds || []);
            const pid = String(problem._id);
            const isNewSolve = !solvedSet.has(pid);
            if (isNewSolve) {
              solvedSet.add(pid);
              user.solvedProblemIds = Array.from(solvedSet);
              user.problemsSolved = user.solvedProblemIds.length;
              user.totalScore += scorePercent;
            } else {
              user.totalScore += Math.round(scorePercent * 0.25);
            }

            if (user.lastSolvedDate !== today) {
              const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
              user.streak = user.lastSolvedDate === yesterday ? (user.streak || 0) + 1 : 1;
              user.lastSolvedDate = today;
            }

            user.recentActivity.unshift(`Solved ${problem.title}`);
            user.recentActivity = user.recentActivity.slice(0, 8);
          }

          const allSubs = await Submission.find({ userId: String(user._id) });
          const passedSubs = allSubs.filter((s) => s.passed).length;
          user.avgScore = allSubs.length
            ? Math.round((passedSubs / allSubs.length) * 100)
            : 0;

          if (feedback) {
            const skillScore = Math.round(
              ((feedback.Efficiency.score +
                feedback["Code Readability"].score +
                feedback["Edge Cases"].score) /
                3) *
                10
            );
            const skillIndex = user.skills.findIndex((s) => s.name === problem.pattern);
            if (skillIndex !== -1) {
              user.skills[skillIndex].score = Math.round(
                (user.skills[skillIndex].score + skillScore) / 2
              );
              user.markModified("skills");
            } else {
              user.skills.push({ name: problem.pattern, score: skillScore });
            }
          }

          await user.save();
          updatedSkills = user.skills;
        }
      }

      res.json({
        submissionId: submission._id,
        status,
        passed: passedFlag,
        results: normalized,
        aiFeedback: feedback,
        skills: updatedSkills,
        weakAreas: [...new Set(weakAreas)],
      });
    };

    if (testCases.length === 0) {
      const standaloneResults = await runStandaloneCode({
        language,
        code,
        customInput: "",
      });
      const ok = standaloneResults.every((r) => r.passed);
      return await finalizeSubmission(standaloneResults, ok);
    }

    runCode(
      { language, code, testCases, problemSlug: problem.slug || "" },
      async (results, runtimeError) => {
      if (runtimeError) {
        return res.json({
          status: "Runtime Error",
          results: [],
          error: runtimeError,
          weakAreas: [],
          aiFeedback: null,
          skills: userId ? (await User.findById(userId))?.skills || [] : [],
        });
      }

      const normalized = results.map((r) => ({
        ...r,
        passed: Boolean(r.passed),
      }));

      const passed = normalized.length > 0 && normalized.every((r) => r.passed);
      await finalizeSubmission(normalized, passed);
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Submit failed" });
  }
};

export const getUserSubmissions = async (req, res) => {
  try {
    const userId = String(req.user._id);
    const { problemId } = req.query;
    const filter = { userId };
    if (problemId) filter.problemId = String(problemId);

    const submissions = await Submission.find(filter)
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(submissions);
  } catch (err) {
    console.error("getUserSubmissions error:", err);
    res.status(500).json({ error: "Could not load submissions" });
  }
};

export const getSubmissionById = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) return res.status(404).json({ error: "Submission not found" });
    if (String(submission.userId) !== String(req.user._id)) {
      return res.status(403).json({ error: "Not authorized" });
    }
    res.json(submission);
  } catch (err) {
    console.error("getSubmissionById error:", err);
    res.status(500).json({ error: "Could not load submission" });
  }
};
