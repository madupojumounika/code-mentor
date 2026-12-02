const isStarterStub = (code) => {
  const nonEmpty = code
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("//") && !l.startsWith("#") && !l.startsWith("/*") && !l.startsWith("*"));
  if (nonEmpty.length <= 3) {
    const joined = nonEmpty.join(" ");
    if (/return\s+(0|0\.0|false|False|true|True|""|''|null|None|\[\]|\{\}|head|args|new\s+int\[\]\{\});?/.test(joined)) {
      return true;
    }
  }
  return false;
};

const isOptimalEqualOrBetter = (estimated, optimal) => {
  const rank = (c) => {
    const s = String(c || "").toLowerCase().replace(/\s+/g, "");
    if (s.includes("o(1)")) return 1;
    if (s.includes("logn") && !s.includes("nlogn")) return 2;
    if (s.includes("nlogn") || s.includes("nlog")) return 4;
    if (s.includes("n²") || s.includes("n^2") || s.includes("n*n")) return 6;
    if (s.includes("2^n") || s.includes("n!")) return 7;
    if (s.includes("o(n)") || s.includes("o(v+e)") || s.includes("o(m+n)")) return 3;
    if (s.includes("o(m*n)") || s.includes("o(mn)") || s.includes("o(r*c)")) return 5;
    return 4;
  };
  return rank(estimated) <= rank(optimal);
};

export const ruleAnalyzer = ({ problem, submission, testResults = [] }) => {
  const code = submission?.code || "";
  const language = submission?.language || "javascript";
  const lines = code.split("\n");
  const pattern = (problem?.pattern || "").toLowerCase();
  const title = (problem?.title || "Problem").trim();
  const optimalTime = problem?.optimalTime || "O(n)";
  const optimalSpace = problem?.optimalSpace || "O(1)";

  const totalCount = Array.isArray(testResults) ? testResults.length : 0;
  const passedCount = Array.isArray(testResults)
    ? testResults.filter((t) => t?.passed).length
    : 0;
  const firstFailure = Array.isArray(testResults)
    ? testResults.find((t) => t && !t.passed)
    : null;
  const hasRuntimeError = Array.isArray(testResults)
    ? testResults.some((t) => /error/i.test(String(t?.status || "")) || /error/i.test(String(t?.output || "")))
    : false;
  const allPassed =
    totalCount > 0 ? passedCount === totalCount : submission?.passed !== false;
  const stub = isStarterStub(code);

  const feedback = {
    Efficiency: { score: 8, comments: [], suggestions: [] },
    "Code Readability": { score: 8, comments: [], suggestions: [] },
    "Edge Cases": { score: 8, comments: [], suggestions: [] },
    complexity: {
      time: optimalTime,
      space: optimalSpace,
      bestTime: optimalTime,
      bestSpace: optimalSpace,
    },
    lineFeedback: [],
    learningTips: [],
    summary: "",
  };

  // Algorithm complexity estimation
  const nestedBraceLoops =
    /(for\s*\([^)]*\)\s*\{[\s\S]*for\s*\([^)]*\))|(while\s*\([^)]*\)\s*\{[\s\S]*while\s*\([^)]*\))|(for\s*\([^)]*\)\s*\{[\s\S]*while\s*\([^)]*\))/;
  const nestedPyLoops = /for\s+.*:\s*\n(?:\s+.*\n)*?\s+for\s+.*:/;
  const hasSort = /\.sort\(|Arrays\.sort|Collections\.sort|std::sort|\bsorted\s*\(/.test(code);
  const hasRecursion = (() => {
    const fnMatch = code.match(/(?:function|def)\s+([A-Za-z0-9_]+)/);
    if (!fnMatch) return false;
    const fnName = fnMatch[1];
    return new RegExp(`\\b${fnName}\\s*\\(`).test(code.slice(code.indexOf(fnName) + fnName.length));
  })();
  const isMatrixProblem =
    pattern.includes("matrix") ||
    pattern.includes("2d") ||
    pattern.includes("graph") ||
    /sudoku|island|matrix|grid|board|spiral|rotate|zeroes/i.test(title);

  let estimatedTime = optimalTime;
  if (stub) {
    estimatedTime = "O(1) (Stub)";
  } else if (nestedBraceLoops.test(code) || nestedPyLoops.test(code)) {
    estimatedTime = isMatrixProblem ? optimalTime : "O(n²)";
  } else if (hasSort) {
    estimatedTime = "O(n log n)";
  } else if (hasRecursion && pattern.includes("backtracking")) {
    estimatedTime = optimalTime;
  }

  const usesExtraDS =
    /\b(Map|Set|new Array|ArrayList|HashMap|HashSet|unordered_map|unordered_set|vector<|dp\b|memo\b|deque|PriorityQueue|Stack|Queue)\b/.test(code) ||
    (language === "python" && /=\s*(\{\}|\[\]|set\(|dict\(|defaultdict\(|Counter\(|deque\()/.test(code));

  let estimatedSpace = usesExtraDS || hasRecursion ? "O(n)" : "O(1)";
  if (isMatrixProblem && usesExtraDS) estimatedSpace = optimalSpace;

  feedback.complexity.time = estimatedTime;
  feedback.complexity.space = estimatedSpace;

  // Calibration based on execution truth + complexity
  if (stub) {
    feedback.Efficiency.score = 2;
    feedback["Code Readability"].score = 4;
    feedback["Edge Cases"].score = 2;
    feedback.Efficiency.comments.push("Submitted code still contains only the starter stub.");
    feedback.Efficiency.suggestions.push(
      `Implement the ${problem?.pattern || "target"} algorithm to achieve ${optimalTime} time and ${optimalSpace} space.`
    );
  } else if (hasRuntimeError) {
    feedback.Efficiency.score = 3;
    feedback["Edge Cases"].score = 3;
    feedback.Efficiency.comments.push(
      `Execution encountered a runtime/compile error (${passedCount}/${totalCount} cases passed).`
    );
    feedback["Edge Cases"].suggestions.push(
      `Fix the error reported on Case #1: ${String(firstFailure?.output || "").slice(0, 140)}`
    );
  } else if (totalCount > 0 && passedCount < totalCount) {
    const ratio = passedCount / totalCount;
    feedback.Efficiency.score = ratio > 0 ? 5 : 3;
    feedback["Edge Cases"].score = ratio > 0 ? 4 : 3;
    feedback.Efficiency.comments.push(
      `Only ${passedCount}/${totalCount} test cases passed.`
    );
    if (firstFailure) {
      feedback["Edge Cases"].comments.push(
        `Failed on input ${firstFailure.input}: expected ${firstFailure.expected}, got ${firstFailure.output}.`
      );
      feedback["Edge Cases"].suggestions.push(
        "Trace your state transitions and boundary conditions against the failing test case above."
      );
    }
  } else {
    // Passed all tests
    const optimalMatch = isOptimalEqualOrBetter(estimatedTime, optimalTime);
    feedback.Efficiency.score = optimalMatch ? 9 : 6;
    if (!optimalMatch) {
      feedback.Efficiency.comments.push(
        `All ${totalCount} tests passed, though estimated complexity (${estimatedTime}) is slower than optimal (${optimalTime}).`
      );
      feedback.Efficiency.suggestions.push(
        `Optimize with ${problem?.pattern || "hashing / two pointers"} to achieve ${optimalTime}.`
      );
    } else {
      feedback.Efficiency.comments.push(
        `All ${totalCount || "checked"} test cases passed with complexity aligned to ${optimalTime}.`
      );
    }

    if (usesExtraDS && optimalSpace.includes("O(1)")) {
      feedback.Efficiency.score = Math.max(7, feedback.Efficiency.score - 1);
      feedback.Efficiency.suggestions.push(
        `Can be optimized further to ${optimalSpace} auxiliary space.`
      );
    }
  }

  // Boundary guard checks
  const hasGuard =
    /null|undefined|None|nullptr|empty\(\)|\.length\s*[<>=!]=?\s*0|\.size\(\)\s*==\s*0|len\(|if\s*\(!/.test(
      code
    );
  if (allPassed && !stub) {
    feedback["Edge Cases"].score = hasGuard ? 9 : 8;
    feedback["Edge Cases"].comments.push(
      hasGuard
        ? "Includes explicit guards for boundary/empty inputs."
        : "Passes sample cases; consider adding explicit empty/null input guards."
    );
  }

  // Line-by-line readability feedback
  let longLineCount = 0;
  lines.forEach((line, index) => {
    if (line.length > 105) {
      longLineCount += 1;
      feedback.lineFeedback.push({
        line: index + 1,
        message: "Line exceeds 105 characters; split complex logic for readability.",
      });
    }
    if (/console\.log|System\.out\.print|cout\s*<<|\bprint\s*\(/.test(line)) {
      feedback.lineFeedback.push({
        line: index + 1,
        message: "Remove debug logging before final interview submission.",
      });
    }
  });

  if (!stub) {
    if (longLineCount > 2) {
      feedback["Code Readability"].score = 7;
      feedback["Code Readability"].comments.push("Some long lines reduce scannability.");
      feedback["Code Readability"].suggestions.push("Extract helper variables or split chained calls.");
    } else {
      feedback["Code Readability"].score = 9;
      feedback["Code Readability"].comments.push("Clean formatting and readable control flow.");
    }
  }

  feedback.learningTips.push(
    `Pattern takeaway (${problem?.pattern || "DSA"}): aim for ${optimalTime} time and ${optimalSpace} space on ${title}.`
  );
  if (firstFailure) {
    feedback.learningTips.push(
      `Debug failing case input=${firstFailure.input}: expected ${firstFailure.expected} vs output ${firstFailure.output}.`
    );
  } else {
    feedback.learningTips.push(
      "Walk through edge cases (empty input, single element, duplicates, negative/max values) in interviews."
    );
  }

  if (stub) {
    feedback.summary = `Starter template submitted for ${title} (${passedCount}/${totalCount} passed). Implement the ${problem?.pattern || "target"} solution first.`;
  } else if (totalCount > 0 && passedCount < totalCount) {
    feedback.summary = `${title}: ${passedCount}/${totalCount} test cases passed in ${language}. Fix the failing case (${String(firstFailure?.status || "Wrong Answer")}) to reach Acceptance.`;
  } else {
    feedback.summary = `${title} (${language}): ${totalCount > 0 ? `All ${passedCount}/${totalCount} test cases passed` : "Analyzed"} with estimated ${estimatedTime} time and ${estimatedSpace} space.`;
  }

  return feedback;
};
