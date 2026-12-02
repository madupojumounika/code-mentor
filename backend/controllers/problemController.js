import axios from "axios";
import Problem from "../models/problem.js";
import { loadProblems, findProblemById } from "../utils/problemLoader.js";

export const getAllProblems = async (req, res) => {
  try {
    const problems = await loadProblems();
    res.json(problems);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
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

export const getLeetCodeDaily = async (req, res) => {
  try {
    const response = await axios.post(
      "https://leetcode.com/graphql",
      {
        query: `
          query questionOfToday {
            activeDailyCodingChallengeQuestion {
              date
              link
              question {
                title
                titleSlug
                difficulty
                acRate
                topicTags {
                  name
                }
              }
            }
          }
        `,
      },
      {
        headers: { "Content-Type": "application/json", "User-Agent": "Mozilla/5.0" },
        timeout: 6000,
      }
    );

    const daily = response.data?.data?.activeDailyCodingChallengeQuestion;
    if (!daily?.question) {
      throw new Error("Empty LeetCode response");
    }

    res.json({
      source: "live-leetcode",
      date: daily.date,
      title: daily.question.title,
      slug: daily.question.titleSlug,
      difficulty: daily.question.difficulty,
      acRate: Math.round(daily.question.acRate || 0),
      tags: (daily.question.topicTags || []).map((t) => t.name),
      externalUrl: `https://leetcode.com${daily.link}`,
      platform: "LeetCode",
    });
  } catch (err) {
    // Graceful fallback if offline or rate-limited
    const fallback = await Problem.findOne({ platform: "LeetCode" }).lean();
    res.json({
      source: "curated-fallback",
      date: new Date().toISOString().slice(0, 10),
      title: fallback?.title || "Longest Substring Without Repeating Characters",
      slug: fallback?.slug || "longest-substring-without-repeating-characters",
      difficulty: fallback?.difficulty || "Medium",
      acRate: 35,
      tags: [fallback?.pattern || "Sliding Window", fallback?.category || "String"],
      externalUrl:
        fallback?.externalUrl ||
        "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
      platform: "LeetCode",
    });
  }
};

export const getCodeforcesProblems = async (req, res) => {
  try {
    const tag = req.query.tag || "";
    const url = tag
      ? `https://codeforces.com/api/problemset.problems?tags=${encodeURIComponent(tag)}`
      : "https://codeforces.com/api/problemset.problems";

    const response = await axios.get(url, { timeout: 6000 });
    const rawProblems = response.data?.result?.problems || [];
    const list = rawProblems
      .filter((p) => p.contestId && p.index && p.rating && p.rating <= 1600)
      .slice(0, 18)
      .map((p) => ({
        _id: `cf-${p.contestId}-${p.index}`,
        slug: `cf-${p.contestId}-${p.index}`,
        title: `${p.contestId}${p.index}. ${p.name}`,
        category: p.tags?.[0] || "Algorithms",
        pattern: p.tags?.[0] || "Competitive Programming",
        difficulty: p.rating <= 1000 ? "Easy" : p.rating <= 1400 ? "Medium" : "Hard",
        rating: p.rating,
        platform: "Codeforces",
        externalUrl: `https://codeforces.com/problemset/problem/${p.contestId}/${p.index}`,
        tags: p.tags || [],
      }));

    res.json({ source: "live-codeforces", problems: list });
  } catch (err) {
    res.json({
      source: "offline-fallback",
      problems: [
        {
          _id: "cf-4-A",
          slug: "cf-4-A",
          title: "4A. Watermelon",
          category: "math",
          pattern: "Greedy & Math",
          difficulty: "Easy",
          rating: 800,
          platform: "Codeforces",
          externalUrl: "https://codeforces.com/problemset/problem/4/A",
          tags: ["brute force", "math"],
        },
        {
          _id: "cf-71-A",
          slug: "cf-71-A",
          title: "71A. Way Too Long Words",
          category: "strings",
          pattern: "Strings",
          difficulty: "Easy",
          rating: 800,
          platform: "Codeforces",
          externalUrl: "https://codeforces.com/problemset/problem/71/A",
          tags: ["strings"],
        },
      ],
    });
  }
};

export const importFromLeetCode = async (req, res) => {
  try {
    const { urlOrSlug, sheet = "Pattern-Wise Main", pattern = "Custom Imported" } =
      req.body;
    if (!urlOrSlug) {
      return res.status(400).json({ error: "Provide a LeetCode URL or problem slug" });
    }

    const cleanSlug = urlOrSlug
      .trim()
      .replace(/^https?:\/\/leetcode\.com\/problems\//i, "")
      .split("/")[0]
      .toLowerCase();

    const existing = await Problem.findOne({ slug: cleanSlug }).lean();
    if (existing) {
      return res.json({ message: "Problem already in sheet", problem: existing });
    }

    let questionData = null;
    try {
      const gql = await axios.post(
        "https://leetcode.com/graphql",
        {
          query: `
            query questionData($titleSlug: String!) {
              question(titleSlug: $titleSlug) {
                title
                titleSlug
                difficulty
                content
                topicTags { name }
              }
            }
          `,
          variables: { titleSlug: cleanSlug },
        },
        {
          headers: { "Content-Type": "application/json", "User-Agent": "Mozilla/5.0" },
          timeout: 6000,
        }
      );
      questionData = gql.data?.data?.question;
    } catch {
      questionData = null;
    }

    const title =
      questionData?.title ||
      cleanSlug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

    const plainDesc = questionData?.content
      ? questionData.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 600)
      : `Practice ${title} directly on LeetCode or write your solution in the CodeMentor Terminal IDE.`;

    const category = questionData?.topicTags?.[0]?.name || "Array";

    const created = await Problem.create({
      slug: cleanSlug,
      title,
      category,
      pattern,
      difficulty: questionData?.difficulty || "Medium",
      sheets: [sheet],
      platform: "LeetCode",
      externalUrl: `https://leetcode.com/problems/${cleanSlug}/`,
      companies: ["Community Imported"],
      description: plainDesc,
      optimalTime: "O(n)",
      optimalSpace: "O(n)",
      starterCode: {
        javascript: `function solution(...args) {\n  // Practice ${title} or open on LeetCode\n  return args;\n}`,
        python: `def solution(*args):\n    # Practice ${title} or open on LeetCode\n    return args`,
        java: `public static Object solution(Object... args) {\n    return args;\n}`,
        cpp: `auto solution(vector<int> args) {\n    return args;\n}`,
      },
      testCases: [],
    });

    res.status(201).json({ message: "Imported into DSA Sheet", problem: created });
  } catch (err) {
    console.error("importFromLeetCode error:", err);
    res.status(500).json({ error: "Could not import problem" });
  }
};
