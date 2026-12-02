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
