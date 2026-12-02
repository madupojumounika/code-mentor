import { DSA_PART_1 } from "./dsaCatalogPart1.js";
import { DSA_PART_2 } from "./dsaCatalogPart2.js";

const JAVA_TYPES = {
  int: "int",
  double: "double",
  bool: "boolean",
  string: "String",
  "int[]": "int[]",
  "int[][]": "int[][]",
  "double[]": "double[]",
  "string[]": "String[]",
  "string[][]": "String[][]",
  "bool[]": "boolean[]",
  ListNode: "ListNode",
  TreeNode: "TreeNode",
};

const JAVA_DEFAULTS = {
  int: "0",
  double: "0.0",
  bool: "false",
  string: '""',
  "int[]": "new int[]{}",
  "int[][]": "new int[][]{}",
  "double[]": "new double[]{}",
  "string[]": "new String[]{}",
  "string[][]": "new String[][]{}",
  "bool[]": "new boolean[]{}",
  ListNode: "head",
  TreeNode: "0",
};

const CPP_TYPES = {
  int: "int",
  double: "double",
  bool: "bool",
  string: "string",
  "int[]": "vector<int>",
  "int[][]": "vector<vector<int>>",
  "double[]": "vector<double>",
  "string[]": "vector<string>",
  "string[][]": "vector<vector<string>>",
  "bool[]": "vector<bool>",
  ListNode: "vector<int>",
  TreeNode: "vector<int>",
};

const CPP_DEFAULTS = {
  int: "0",
  double: "0.0",
  bool: "false",
  string: '""',
  "int[]": "{}",
  "int[][]": "{}",
  "double[]": "{}",
  "string[]": "{}",
  "string[][]": "{}",
  "bool[]": "{}",
  ListNode: "{}",
  TreeNode: "{}",
};

const JS_DEFAULTS = {
  int: "0",
  double: "0",
  bool: "false",
  string: '""',
  "int[]": "[]",
  "int[][]": "[]",
  "double[]": "[]",
  "string[]": "[]",
  "string[][]": "[]",
  "bool[]": "[]",
  ListNode: "head",
  TreeNode: "null",
};

const PY_DEFAULTS = {
  int: "0",
  double: "0.0",
  bool: "False",
  string: '""',
  "int[]": "[]",
  "int[][]": "[]",
  "double[]": "[]",
  "string[]": "[]",
  "string[][]": "[]",
  "bool[]": "[]",
  ListNode: "head",
  TreeNode: "None",
};

function generateStarterCode(paramsSpec, title) {
  const params = paramsSpec.slice(0, -1);
  const retType = paramsSpec[paramsSpec.length - 1] || "int";

  const paramNames = params.map(([name]) => name).join(", ");
  const javaParams = params
    .map(([name, t]) => `${JAVA_TYPES[t] || "Object"} ${name}`)
    .join(", ");
  const cppParams = params
    .map(([name, t]) => `${CPP_TYPES[t] || "auto"} ${name}`)
    .join(", ");

  const jsRet = JS_DEFAULTS[retType] ?? "null";
  const pyRet = PY_DEFAULTS[retType] ?? "None";
  const javaRet = JAVA_DEFAULTS[retType] ?? "null";
  const cppRet = CPP_DEFAULTS[retType] ?? "{}";

  return {
    javascript: `function solution(${paramNames}) {\n  // ${title}\n  return ${jsRet};\n}`,
    python: `def solution(${paramNames}):\n    # ${title}\n    return ${pyRet}`,
    java: `public static ${JAVA_TYPES[retType] || "Object"} solution(${javaParams}) {\n    // ${title}\n    return ${javaRet};\n}`,
    cpp: `${CPP_TYPES[retType] || "auto"} solution(${cppParams}) {\n    // ${title}\n    return ${cppRet};\n}`,
  };
}

export const buildDSA300Catalog = () => {
  const seenSlugs = new Set();
  const list = [];

  for (const row of [...DSA_PART_1, ...DSA_PART_2]) {
    const [
      slug,
      title,
      category,
      pattern,
      difficulty,
      sheets,
      companies,
      paramsSpec,
      description,
      rawTestCases,
      optimalTime,
      optimalSpace,
    ] = row;

    if (seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    const testCases = (rawTestCases || []).map(([input, output]) => ({
      input,
      output,
    }));

    const mergedSheets = Array.from(new Set(["All 300+ DSA", ...(sheets || [])]));

    list.push({
      slug,
      title,
      category,
      pattern,
      difficulty,
      sheets: mergedSheets,
      platform: "LeetCode",
      externalUrl: `https://leetcode.com/problems/${slug}/`,
      companies: companies || [],
      description,
      optimalTime: optimalTime || "O(n)",
      optimalSpace: optimalSpace || "O(1)",
      starterCode: generateStarterCode(paramsSpec, title),
      testCases,
    });
  }

  return list;
};

export const mergeCatalogWithRemote = (remote = []) => {
  const base = buildDSA300Catalog();
  if (!Array.isArray(remote) || remote.length === 0) return base;

  const byKey = new Map();
  for (const r of remote) {
    if (!r) continue;
    if (r.slug) byKey.set(String(r.slug).trim().toLowerCase(), r);
    if (r.title) byKey.set(String(r.title).trim().toLowerCase(), r);
  }

  const matchedIds = new Set();
  const merged = base.map((b) => {
    const r =
      byKey.get(b.slug.toLowerCase()) ||
      byKey.get(b.title.trim().toLowerCase());
    if (!r) return b;
    if (r._id) matchedIds.add(String(r._id));
    return {
      ...b,
      ...r,
      _id: r._id || b._id,
      slug: b.slug,
      title: b.title,
      category: b.category,
      pattern: b.pattern,
      sheets: b.sheets,
      platform: b.platform,
      externalUrl: b.externalUrl,
      companies: Array.isArray(r.companies) && r.companies.length > 0 ? r.companies : b.companies,
      description:
        r.description && r.description.length > 40 ? r.description : b.description,
      optimalTime: r.optimalTime || b.optimalTime,
      optimalSpace: r.optimalSpace || b.optimalSpace,
      starterCode:
        r.starterCode && Object.keys(r.starterCode).length > 0
          ? { ...b.starterCode, ...r.starterCode }
          : b.starterCode,
      testCases:
        Array.isArray(r.testCases) && r.testCases.length > 0
          ? r.testCases
          : b.testCases,
    };
  });

  for (const r of remote) {
    if (!r) continue;
    const normTitle = String(r.title || "").trim().toLowerCase();
    const normSlug = String(r.slug || "").trim().toLowerCase();
    const already =
      (r._id && matchedIds.has(String(r._id))) ||
      merged.some(
        (m) =>
          (normSlug && m.slug.toLowerCase() === normSlug) ||
          (normTitle && m.title.trim().toLowerCase() === normTitle)
      );
    if (!already) {
      merged.push(r);
    }
  }

  return merged;
};
