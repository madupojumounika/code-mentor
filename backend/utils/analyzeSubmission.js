import Groq from "groq-sdk";
import { ruleAnalyzer } from "./ruleAnalyzer.js";

const groq = process.env.GROQ_API_KEY
  ? new Groq({ apiKey: process.env.GROQ_API_KEY })
  : null;

const PREFERRED_GROQ_MODELS = [
  process.env.GROQ_MODEL,
  "llama-3.3-70b-versatile",
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3-32b",
  "meta-llama/llama-4-scout-17b-16e-instruct",
  "llama-3.1-8b-instant",
  "gemma2-9b-it",
  "mixtral-8x7b-32768",
].filter(Boolean);

const NON_CHAT_MODEL_RE = /whisper|tts|guard|safeguard|orpheus|embed|audio|distil-whisper/i;

let cachedChatModels = null;
let cachedModelsAt = 0;
const MODEL_CACHE_TTL_MS = 10 * 60 * 1000;

async function getCandidateGroqModels() {
  if (!groq) return [];
  const now = Date.now();
  if (cachedChatModels && now - cachedModelsAt < MODEL_CACHE_TTL_MS) {
    return cachedChatModels;
  }

  try {
    const listRes = await groq.models.list();
    const available = (listRes?.data || [])
      .map((m) => m.id)
      .filter((id) => id && !NON_CHAT_MODEL_RE.test(id));

    if (available.length > 0) {
      const availableSet = new Set(available);
      const ranked = [];
      for (const pref of PREFERRED_GROQ_MODELS) {
        if (availableSet.has(pref) && !ranked.includes(pref)) {
          ranked.push(pref);
        }
      }
      for (const id of available) {
        if (!ranked.includes(id)) {
          ranked.push(id);
        }
      }
      cachedChatModels = ranked;
      cachedModelsAt = now;
      return ranked;
    }
  } catch (err) {
    console.warn("Groq models.list() fallback:", err.message);
  }

  return PREFERRED_GROQ_MODELS;
}

async function requestGroqAnalysis(prompt) {
  const candidates = await getCandidateGroqModels();
  let lastError = null;

  for (const model of candidates) {
    try {
      const response = await groq.chat.completions.create({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are a precise FAANG technical interviewer and static code analyzer. Always respond with valid JSON matching the exact schema requested.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.15,
        response_format: { type: "json_object" },
      });
      const content = response?.choices?.[0]?.message?.content;
      if (content) return { content, model };
    } catch (err) {
      lastError = err;
      const msg = String(err?.message || "");
      // Retry same model without response_format if the model rejects json_object mode
      if (/response_format|json_object/i.test(msg)) {
        try {
          const fallbackRes = await groq.chat.completions.create({
            model,
            messages: [{ role: "user", content: prompt }],
            temperature: 0.15,
          });
          const content = fallbackRes?.choices?.[0]?.message?.content;
          if (content) return { content, model };
        } catch (innerErr) {
          lastError = innerErr;
        }
      }
      // Try next model on 404 / model_not_found / decommissioned / access errors
      if (err?.status === 404 || /model_not_found|does not exist|decommissioned|not_found/i.test(msg)) {
        continue;
      }
      break;
    }
  }

  if (lastError) throw lastError;
  return null;
}

export const analyzeSubmission = async ({ problem, submission, testResults = [] }) => {
  const { code = "", language = "javascript", status = "" } = submission || {};
  const ruleFeedback = ruleAnalyzer({ problem, submission, testResults });

  const totalCount = Array.isArray(testResults) ? testResults.length : 0;
  const passedCount = Array.isArray(testResults)
    ? testResults.filter((t) => t?.passed).length
    : 0;

  const numberedCode = code
    .split("\n")
    .map((line, i) => `${i + 1}: ${line}`)
    .join("\n");

  let groqFeedback = null;

  if (groq) {
    try {
      const prompt = `Analyze this DSA code submission objectively and return STRICT JSON ONLY matching the exact schema below.

Problem Context:
- Title: ${problem.title}
- Category: ${problem.category || "DSA"}
- Difficulty: ${problem.difficulty || "Medium"}
- Pattern: ${problem.pattern || "General"}
- Known Optimal Time: ${problem.optimalTime || "O(n)"}
- Known Optimal Space: ${problem.optimalSpace || "O(1)"}
- Description: ${String(problem.description || "").slice(0, 1200)}

Execution Ground Truth:
- Language: ${language}
- Verdict: ${status || (passedCount === totalCount && totalCount > 0 ? "Accepted" : "Needs Review")}
- Test Cases Passed: ${passedCount}/${totalCount}
- Detailed Test Results:
${JSON.stringify(testResults.slice(0, 8), null, 2)}

Numbered Submitted Code:
${numberedCode}

Grading Rules:
1. Base "complexity.time" and "complexity.space" strictly on the SUBMITTED code's real algorithm (do NOT blindly copy Known Optimal unless the submitted code actually achieves it). Set "bestTime" and "bestSpace" to Known Optimal.
2. If Test Cases Passed < total or code is a stub / has runtime/compile errors, give Efficiency <= 5 and Edge Cases <= 5, and explain the exact failing test case or bug in "summary" and "lineFeedback".
3. Reference ONLY real line numbers from Numbered Submitted Code in "lineFeedback".
4. Scores must be integers from 1 to 10.

Required JSON schema:
{
  "Efficiency": {"score": number, "comments": string[], "suggestions": string[]},
  "Code Readability": {"score": number, "comments": string[], "suggestions": string[]},
  "Edge Cases": {"score": number, "comments": string[], "suggestions": string[]},
  "complexity": {"time": string, "space": string, "bestTime": string, "bestSpace": string},
  "lineFeedback": [{"line": number, "message": string}],
  "learningTips": string[],
  "summary": string
}`;

      const result = await requestGroqAnalysis(prompt);
      let text = result?.content;

      if (text) {
        text = text.replace(/```json|```/g, "").trim();
        const firstBrace = text.indexOf("{");
        const lastBrace = text.lastIndexOf("}");
        if (firstBrace !== -1 && lastBrace !== -1) {
          text = text.slice(firstBrace, lastBrace + 1);
        }
        try {
          groqFeedback = JSON.parse(text);
        } catch (e) {
          console.error("Groq JSON parse failed:", e.message);
          groqFeedback = null;
        }
      }
    } catch (err) {
      console.error("Groq error:", err.message);
      groqFeedback = null;
    }
  }

  const finalFeedback = mergeFeedback(ruleFeedback, groqFeedback);
  finalFeedback.testResults = testResults;

  const eff = finalFeedback?.Efficiency?.score ?? 5;
  const read = finalFeedback?.["Code Readability"]?.score ?? 5;
  const edge = finalFeedback?.["Edge Cases"]?.score ?? 5;

  finalFeedback.overallScore = Math.max(
    1,
    Math.min(10, Math.round((eff + read + edge) / 3))
  );

  return finalFeedback;
};

const clampScore = (val, fallback) => {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(1, Math.min(10, Math.round(num)));
};

function mergeFeedback(rule, ai) {
  if (!ai || typeof ai !== "object") return rule;

  return {
    Efficiency: mergeSection(rule.Efficiency, ai.Efficiency),
    "Code Readability": mergeSection(rule["Code Readability"], ai["Code Readability"]),
    "Edge Cases": mergeSection(rule["Edge Cases"], ai["Edge Cases"]),
    complexity: {
      time: ai.complexity?.time || rule.complexity.time,
      space: ai.complexity?.space || rule.complexity.space,
      bestTime: ai.complexity?.bestTime || rule.complexity.bestTime,
      bestSpace: ai.complexity?.bestSpace || rule.complexity.bestSpace,
    },
    lineFeedback:
      Array.isArray(ai.lineFeedback) && ai.lineFeedback.length > 0
        ? ai.lineFeedback
            .filter((lf) => lf && Number.isFinite(Number(lf.line)) && lf.message)
            .slice(0, 8)
        : rule.lineFeedback || [],
    learningTips:
      Array.isArray(ai.learningTips) && ai.learningTips.length > 0
        ? ai.learningTips.slice(0, 5)
        : rule.learningTips || [],
    summary: ai.summary || rule.summary,
  };
}

function mergeSection(rulePart, aiPart) {
  if (!aiPart || typeof aiPart !== "object") return rulePart;
  return {
    score: clampScore(aiPart.score, rulePart.score),
    comments:
      Array.isArray(aiPart.comments) && aiPart.comments.length > 0
        ? aiPart.comments.slice(0, 4)
        : rulePart.comments,
    suggestions:
      Array.isArray(aiPart.suggestions) && aiPart.suggestions.length > 0
        ? aiPart.suggestions.slice(0, 4)
        : rulePart.suggestions,
  };
}
