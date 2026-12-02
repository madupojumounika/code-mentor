class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function buildList(arr) {
  if (!Array.isArray(arr)) return null;
  const dummy = new ListNode(0);
  let cur = dummy;
  for (const v of arr) {
    cur.next = new ListNode(v);
    cur = cur.next;
  }
  return dummy.next;
}

function listToArray(head) {
  const res = [];
  let steps = 0;
  while (head && steps < 10000) {
    res.push(head.val);
    head = head.next;
    steps += 1;
  }
  return res;
}

class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function buildTree(arr) {
  if (!Array.isArray(arr) || arr.length === 0 || arr[0] === null) return null;
  const root = new TreeNode(arr[0]);
  const q = [root];
  let i = 1;
  while (q.length > 0 && i < arr.length) {
    const node = q.shift();
    if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
      node.left = new TreeNode(arr[i]);
      q.push(node.left);
    }
    i += 1;
    if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
      node.right = new TreeNode(arr[i]);
      q.push(node.right);
    }
    i += 1;
  }
  return root;
}

function treeToArray(root) {
  if (!root) return [];
  const res = [];
  const q = [root];
  while (q.length > 0 && res.length < 10000) {
    const n = q.shift();
    if (n) {
      res.push(n.val);
      q.push(n.left);
      q.push(n.right);
    } else {
      res.push(null);
    }
  }
  while (res.length > 0 && res[res.length - 1] === null) res.pop();
  return res;
}

const UNORDERED_OUTER_SLUGS = new Set([
  "two-sum",
  "top-k-frequent-elements",
  "intersection-of-two-arrays",
  "intersection-of-two-arrays-ii",
  "find-all-anagrams-in-a-string",
  "course-schedule-ii",
  "k-closest-points-to-origin",
  "pacific-atlantic-water-flow",
  "word-search-ii",
  "permutations",
  "permutations-ii",
  "letter-combinations-of-a-phone-number",
  "n-queens",
  "find-k-closest-elements",
  "reconstruct-itinerary",
  "word-break-ii",
]);

const UNORDERED_DEEP_SLUGS = new Set([
  "group-anagrams",
  "3sum",
  "4sum",
  "subsets",
  "subsets-ii",
  "combination-sum",
  "combination-sum-ii",
  "combination-sum-iii",
  "combinations",
  "accounts-merge",
  "palindrome-partitioning",
]);

const deepEqualWithTolerance = (a, b) => {
  if (typeof a === "number" && typeof b === "number") {
    return Math.abs(a - b) <= 1e-5;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, idx) => deepEqualWithTolerance(item, b[idx]));
  }
  return a === b;
};

const sortCanonical = (val, deepInner) => {
  if (!Array.isArray(val)) return val;
  const mapped = deepInner
    ? val.map((item) => (Array.isArray(item) ? sortCanonical(item, true) : item))
    : val.slice();
  return mapped.sort((x, y) => JSON.stringify(x).localeCompare(JSON.stringify(y)));
};

const compareOutputs = (actual, expected, problemSlug = "") => {
  try {
    const a = JSON.parse(actual);
    const e = JSON.parse(expected);
    if (deepEqualWithTolerance(a, e)) return true;

    const slug = String(problemSlug || "").toLowerCase();
    if (Array.isArray(a) && Array.isArray(e) && a.length === e.length) {
      if (UNORDERED_DEEP_SLUGS.has(slug)) {
        return deepEqualWithTolerance(sortCanonical(a, true), sortCanonical(e, true));
      }
      if (UNORDERED_OUTER_SLUGS.has(slug)) {
        return deepEqualWithTolerance(sortCanonical(a, false), sortCanonical(e, false));
      }
    }
    return false;
  } catch {
    return (
      String(actual).replace(/\s+/g, "").trim() ===
      String(expected).replace(/\s+/g, "").trim()
    );
  }
};

const extractJsEntrypoint = (code) => {
  const src = String(code || "");
  const explicit = src.match(
    /(?:^|\n)\s*(?:function\s+(solution)\s*\(([^)]*)\)|(?:var|let|const)\s+(solution)\s*=\s*(?:async\s+)?(?:function\s*\(([^)]*)\)|\(([^)]*)\)\s*=>))/
  );
  if (explicit) {
    const fnName = explicit[1] || explicit[3];
    const paramsRaw = explicit[2] ?? explicit[4] ?? explicit[5] ?? "";
    return {
      fnName,
      paramNames: paramsRaw.split(",").map((s) => s.trim()).filter(Boolean),
    };
  }

  const candidates = [
    src.match(/^\s*(?:var|let|const)\s+([a-zA-Z0-9_]+)\s*=\s*(?:async\s+)?function\s*\(([^)]*)\)/m),
    src.match(/^\s*(?:var|let|const)\s+([a-zA-Z0-9_]+)\s*=\s*(?:async\s+)?\(([^)]*)\)\s*=>/m),
    src.match(/^\s*function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/m),
    src.match(/function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/),
  ].filter(Boolean);

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  const best = candidates[0];
  return {
    fnName: best[1],
    paramNames: (best[2] || "").split(",").map((s) => s.trim()).filter(Boolean),
  };
};

const TREE_PARAM_NAMES = new Set(["root", "root1", "root2", "subRoot", "p", "q", "node"]);
const LIST_PARAM_NAMES = new Set(["head", "headA", "headB", "list1", "list2", "l1", "l2"]);

export const runJsLocallyInBrowser = ({
  code,
  testCases = [],
  customInput = "",
  useCustomInput = false,
  problemSlug = "",
}) => {
  const entry = extractJsEntrypoint(code);
  if (!entry) {
    return {
      error:
        "Define a JavaScript function (e.g., function solution(...) or var fn = function(...)) to run.",
      results: [],
    };
  }

  const { fnName, paramNames } = entry;
  const logs = [];
  const fakeConsole = {
    log: (...args) =>
      logs.push(
        args
          .map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a)))
          .join(" ")
      ),
    warn: (...args) => logs.push(args.map(String).join(" ")),
    error: (...args) => logs.push(args.map(String).join(" ")),
  };

  let userFn;
  try {
    // eslint-disable-next-line no-new-func
    const factory = new Function(
      "ListNode",
      "TreeNode",
      "buildList",
      "listToArray",
      "buildTree",
      "treeToArray",
      "console",
      `${code}; return typeof ${fnName} === "function" ? ${fnName} : null;`
    );
    userFn = factory(
      ListNode,
      TreeNode,
      buildList,
      listToArray,
      buildTree,
      treeToArray,
      fakeConsole
    );
  } catch (compileErr) {
    return { error: compileErr.message || "Syntax Error", results: [] };
  }

  if (typeof userFn !== "function") {
    return { error: `Function '${fnName}' not found.`, results: [] };
  }

  const casesToRun =
    useCustomInput && String(customInput).trim()
      ? [{ input: String(customInput).trim(), output: undefined }]
      : testCases;

  if (!casesToRun || casesToRun.length === 0) {
    logs.length = 0;
    const start = performance.now();
    try {
      const res = userFn();
      const serialized =
        res instanceof ListNode
          ? JSON.stringify(listToArray(res))
          : res instanceof TreeNode
          ? JSON.stringify(treeToArray(res))
          : JSON.stringify(res);
      return {
        results: [
          {
            input: "(no input)",
            expected: undefined,
            output: serialized ?? "undefined",
            stdout: logs.join("\n"),
            passed: true,
            status: "Executed (Browser Runner)",
            execTimeMs: Math.max(1, Math.round(performance.now() - start)),
          },
        ],
      };
    } catch (err) {
      return {
        results: [
          {
            input: "(no input)",
            expected: undefined,
            output: err.message || "Runtime Error",
            stdout: logs.join("\n"),
            passed: false,
            status: "Runtime Error",
            execTimeMs: Math.max(1, Math.round(performance.now() - start)),
          },
        ],
      };
    }
  }

  const results = casesToRun.map((tc) => {
    logs.length = 0;
    const start = performance.now();
    try {
      const parsed = JSON.parse(tc.input);
      const rawArgs = Array.isArray(parsed) ? parsed : [parsed];
      const normalizedArgs = rawArgs.map((val, idx) => {
        if (!Array.isArray(val)) return val;
        const pName = paramNames[idx] || "";
        if (
          TREE_PARAM_NAMES.has(pName) ||
          (idx === 0 &&
            (val.includes(null) || String(code).includes("TreeNode")) &&
            pName !== "preorder" &&
            pName !== "inorder")
        ) {
          return buildTree(val);
        }
        if (
          LIST_PARAM_NAMES.has(pName) ||
          (idx === 0 &&
            (String(code).includes("ListNode") || pName === "head"))
        ) {
          return buildList(val);
        }
        return val;
      });

      let res = userFn(...normalizedArgs);
      const hasExpected = tc.output !== undefined && tc.output !== null;
      let expectsArray = false;
      if (hasExpected) {
        try {
          expectsArray = Array.isArray(JSON.parse(tc.output));
        } catch {
          expectsArray = false;
        }
      }

      if (
        res === undefined &&
        normalizedArgs.length > 0 &&
        (Array.isArray(normalizedArgs[0]) || normalizedArgs[0] instanceof ListNode) &&
        expectsArray
      ) {
        res = normalizedArgs[0];
      }

      if (res === undefined) {
        return {
          input: tc.input,
          expected: hasExpected ? tc.output : undefined,
          output: "Runtime Error: Function returned undefined",
          stdout: logs.join("\n"),
          passed: false,
          status: "Runtime Error",
          execTimeMs: Math.max(1, Math.round(performance.now() - start)),
        };
      }

      const actualOutput =
        res instanceof ListNode
          ? JSON.stringify(listToArray(res))
          : res instanceof TreeNode
          ? JSON.stringify(treeToArray(res))
          : JSON.stringify(res);

      const passed = hasExpected
        ? compareOutputs(actualOutput, tc.output, problemSlug)
        : true;

      return {
        input: tc.input,
        expected: hasExpected ? tc.output : undefined,
        output: actualOutput,
        stdout: logs.join("\n"),
        passed,
        status: !hasExpected ? "Executed" : passed ? "Passed" : "Wrong Answer",
        execTimeMs: Math.max(1, Math.round(performance.now() - start)),
      };
    } catch (err) {
      return {
        input: tc.input,
        expected: tc.output ?? undefined,
        output: err.message || "Runtime Error",
        stdout: logs.join("\n"),
        passed: false,
        status: "Runtime Error",
        execTimeMs: Math.max(1, Math.round(performance.now() - start)),
      };
    }
  });

  return { results };
};
