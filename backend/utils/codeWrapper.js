import fs from "fs";
import path from "path";
import { exec } from "child_process";
import os from "os";
import crypto from "crypto";

const OUTPUT_MARKER = "__CM_OUTPUT__";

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

const runCommand = (cmd, timeoutMs = 15000) =>
  new Promise((resolve, reject) => {
    exec(
      cmd,
      { timeout: timeoutMs, maxBuffer: 5 * 1024 * 1024 },
      (err, stdout, stderr) => {
        if (err) {
          if (err.killed || err.signal === "SIGTERM") {
            return reject(
              stderr
                ? `${stderr}\nTime Limit Exceeded (${Math.round(timeoutMs / 1000)}s)`
                : `Time Limit Exceeded (${Math.round(timeoutMs / 1000)}s)`
            );
          }
          return reject(stderr || stdout || err.message);
        }
        resolve(String(stdout || "").trim());
      }
    );
  });

const runPythonCommand = async (file) => {
  try {
    return await runCommand(`python "${file}"`);
  } catch (err) {
    const msg = String(err || "");
    if (/not found|not recognized|enoent/i.test(msg)) {
      return await runCommand(`python3 "${file}"`);
    }
    throw err;
  }
};

const formatCompilerError = (language, rawErr) => {
  const msg = String(rawErr || "Runtime Error");
  if (/not found|is not recognized/i.test(msg)) {
    const toolName =
      language === "java"
        ? "Java compiler (javac)"
        : language === "cpp"
        ? "C++ compiler (g++)"
        : language === "python"
        ? "Python runtime (python/python3)"
        : "Runtime";
    return `${toolName} is not installed on the server. Start the local backend or switch to a supported language.`;
  }
  return msg;
};

const normalize = (v) => String(v).replace(/\s+/g, "").trim();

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

export const compareOutputs = (actual, expected, problemSlug = "") => {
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
    return normalize(actual) === normalize(expected);
  }
};

const extractJsEntrypoint = (code) => {
  const src = String(code || "");
  // Prefer explicit solution function if defined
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

  // Match first top-level LeetCode function (var fn = function(...), const fn = (...) =>, function fn(...))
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

const splitMarkedOutput = (raw) => {
  const text = String(raw || "");
  const idx = text.lastIndexOf(OUTPUT_MARKER);
  if (idx === -1) {
    return { stdout: "", value: text.trim() };
  }
  return {
    stdout: text.slice(0, idx).trim(),
    value: text.slice(idx + OUTPUT_MARKER.length).trim(),
  };
};

const parseJavaSignature = (code) => {
  const src = String(code || "");
  const match = src.match(
    /public\s+(?:static\s+)?([^\s(<]+(?:<[^>()]+>)?(?:\[\])*)\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/
  );
  if (!match) {
    return {
      returnType: "Object",
      methodName: "solution",
      isStatic: true,
      params: [],
    };
  }
  const returnType = match[1].trim();
  const methodName = match[2].trim();
  const isStatic = /\bstatic\b/.test(match[0]);
  const paramsRaw = match[3].trim();
  const params = [];

  if (paramsRaw) {
    let depth = 0;
    let cur = "";
    for (const ch of paramsRaw) {
      if (ch === "<") depth += 1;
      else if (ch === ">") depth -= 1;
      if (ch === "," && depth === 0) {
        params.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) params.push(cur.trim());
  }

  return {
    returnType,
    methodName,
    isStatic,
    params: params.map((p) => {
      const parts = p.split(/\s+/);
      const name = parts.pop() || "arg";
      const type = parts.join(" ");
      return { type, name };
    }),
  };
};

const toJavaLiteral = (val, expectedType = "") => {
  const t = String(expectedType || "").replace(/\s+/g, "");
  const charLiteral = (s) => {
    const str = String(s ?? "");
    const c = str.length > 0 ? str[0] : " ";
    if (c === "'" || c === "\\") return `'\\${c}'`;
    return `'${c}'`;
  };
  const strLiteral = (s) => JSON.stringify(String(s ?? ""));

  if (t === "TreeNode") {
    if (!Array.isArray(val) || val.length === 0) return "null";
    return `buildTree(new Integer[]{${val.map((x) => (x === null ? "null" : x)).join(",")}})`;
  }
  if (t === "ListNode") {
    if (!Array.isArray(val) || val.length === 0) return "null";
    return `buildList(new int[]{${val.join(",")}})`;
  }
  if (t === "char[][]") {
    if (!Array.isArray(val) || val.length === 0) return "new char[0][0]";
    return (
      "new char[][]{" +
      val.map((row) => "{" + row.map(charLiteral).join(",") + "}").join(",") +
      "}"
    );
  }
  if (t === "char[]") {
    if (!Array.isArray(val) || val.length === 0) return "new char[0]";
    return "new char[]{" + val.map(charLiteral).join(",") + "}";
  }
  if (t === "String[][]") {
    if (!Array.isArray(val) || val.length === 0) return "new String[0][0]";
    return (
      "new String[][]{" +
      val.map((row) => "{" + row.map(strLiteral).join(",") + "}").join(",") +
      "}"
    );
  }
  if (t === "String[]") {
    if (!Array.isArray(val) || val.length === 0) return "new String[0]";
    return "new String[]{" + val.map(strLiteral).join(",") + "}";
  }
  if (t === "List<List<String>>") {
    const rows = (Array.isArray(val) ? val : [])
      .map((r) => `new ArrayList<>(Arrays.asList(${(r || []).map(strLiteral).join(",")}))`)
      .join(",");
    return `new ArrayList<>(Arrays.asList(${rows}))`;
  }
  if (t === "List<List<Integer>>") {
    const rows = (Array.isArray(val) ? val : [])
      .map((r) => `new ArrayList<>(Arrays.asList(${(r || []).join(",")}))`)
      .join(",");
    return `new ArrayList<>(Arrays.asList(${rows}))`;
  }
  if (t === "List<String>") {
    return `new ArrayList<>(Arrays.asList(${(Array.isArray(val) ? val : []).map(strLiteral).join(",")}))`;
  }
  if (t === "List<Integer>") {
    return `new ArrayList<>(Arrays.asList(${(Array.isArray(val) ? val : []).join(",")}))`;
  }
  if (t === "int[][]") {
    if (!Array.isArray(val) || val.length === 0) return "new int[0][0]";
    return "new int[][]{" + val.map((r) => "{" + (r || []).join(",") + "}").join(",") + "}";
  }
  if (t === "int[]") {
    if (!Array.isArray(val) || val.length === 0) return "new int[0]";
    return "new int[]{" + val.join(",") + "}";
  }
  if (t === "long[]") {
    if (!Array.isArray(val) || val.length === 0) return "new long[0]";
    return "new long[]{" + val.map((x) => `${x}L`).join(",") + "}";
  }
  if (t === "double[]") {
    if (!Array.isArray(val) || val.length === 0) return "new double[0]";
    return "new double[]{" + val.join(",") + "}";
  }
  if (t === "boolean[]") {
    if (!Array.isArray(val) || val.length === 0) return "new boolean[0]";
    return "new boolean[]{" + val.join(",") + "}";
  }
  if (t === "char") return charLiteral(val);
  if (t === "long") return `${val}L`;

  // Fallback untyped inference
  if (Array.isArray(val)) {
    if (val.length === 0) return "new int[0]";
    if (Array.isArray(val[0])) {
      if (val[0].length > 0 && typeof val[0][0] === "boolean") {
        return "new boolean[][]{" + val.map((r) => "{" + r.join(",") + "}").join(",") + "}";
      }
      if (val[0].length > 0 && typeof val[0][0] === "string") {
        return "new String[][]{" + val.map((r) => "{" + r.map(strLiteral).join(",") + "}").join(",") + "}";
      }
      return "new int[][]{" + val.map((r) => "{" + r.join(",") + "}").join(",") + "}";
    }
    if (val.includes(null)) {
      return "buildTree(new Integer[]{" + val.map((x) => (x === null ? "null" : x)).join(",") + "})";
    }
    if (typeof val[0] === "string") {
      return "new String[]{" + val.map(strLiteral).join(",") + "}";
    }
    if (typeof val[0] === "number" && val.some((n) => String(n).includes("."))) {
      return "new double[]{" + val.join(",") + "}";
    }
    return "new int[]{" + val.join(",") + "}";
  }
  if (val === null) return "null";
  if (typeof val === "string") return strLiteral(val);
  return String(val);
};

const parseCppParams = (code) => {
  const src = String(code || "");
  const match = src.match(
    /(?:^|\n|\s)(?:static\s+)?(void|bool|int|long(?:\s+long)?|double|string|char|auto|vector<[^>]+(?:<[^>]+>)?>)\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/
  );
  if (!match) {
    return { returnType: "auto", fnName: "solution", params: [], hasSolutionClass: /class\s+Solution\b/.test(src) };
  }
  const returnType = match[1].trim();
  const fnName = match[2].trim();
  const paramsRaw = match[3].trim();
  const params = [];
  if (paramsRaw) {
    let depth = 0;
    let cur = "";
    for (const ch of paramsRaw) {
      if (ch === "<") depth += 1;
      else if (ch === ">") depth -= 1;
      if (ch === "," && depth === 0) {
        params.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) params.push(cur.trim());
  }
  return {
    returnType,
    fnName,
    hasSolutionClass: /class\s+Solution\b/.test(src),
    params: params.map((p) => p.replace(/const\s+|&/g, "").trim()),
  };
};

const toCppLiteral = (val, expectedParam = "") => {
  const t = String(expectedParam || "").replace(/\s+/g, "");
  const charLiteral = (s) => {
    const c = String(s ?? "").length > 0 ? String(s)[0] : " ";
    if (c === "'" || c === "\\") return `'\\${c}'`;
    return `'${c}'`;
  };
  const strLiteral = (s) => JSON.stringify(String(s ?? ""));

  if (t.includes("vector<vector<char>>")) {
    return (
      "vector<vector<char>>{" +
      (val || []).map((r) => "{" + (r || []).map(charLiteral).join(",") + "}").join(",") +
      "}"
    );
  }
  if (t.includes("vector<char>")) {
    return "vector<char>{" + (val || []).map(charLiteral).join(",") + "}";
  }
  if (t.includes("vector<vector<string>>")) {
    return (
      "vector<vector<string>>{" +
      (val || []).map((r) => "{" + (r || []).map(strLiteral).join(",") + "}").join(",") +
      "}"
    );
  }
  if (t.includes("vector<string>")) {
    return "vector<string>{" + (val || []).map(strLiteral).join(",") + "}";
  }
  if (t.includes("vector<vector<int>>")) {
    return (
      "vector<vector<int>>{" +
      (val || []).map((r) => "{" + (r || []).join(",") + "}").join(",") +
      "}"
    );
  }
  if (t.includes("vector<int>")) {
    return "vector<int>{" + (val || []).map((x) => (x === null ? -1 : x)).join(",") + "}";
  }

  if (Array.isArray(val)) {
    if (val.length === 0) return "vector<int>{}";
    if (Array.isArray(val[0])) {
      if (val[0].length > 0 && typeof val[0][0] === "string") {
        return "vector<vector<string>>{" + val.map((r) => "{" + r.map(strLiteral).join(",") + "}").join(",") + "}";
      }
      return "vector<vector<int>>{" + val.map((r) => "{" + r.join(",") + "}").join(",") + "}";
    }
    if (typeof val[0] === "string") {
      return "vector<string>{" + val.map(strLiteral).join(",") + "}";
    }
    return "vector<int>{" + val.map((x) => (x === null ? -1 : x)).join(",") + "}";
  }
  if (typeof val === "string") return strLiteral(val);
  return String(val);
};

export const runStandaloneCode = async ({ language, code, customInput = "" }) => {
  const runId = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  const TEMP_DIR = path.join(os.tmpdir(), `codementor_standalone_${runId}`);
  if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR, { recursive: true });
  }

  const startTime = Date.now();
  try {
    let stdout = "";
    const trimmedInput = (customInput || "").trim();

    if (language === "javascript") {
      const file = path.join(TEMP_DIR, "solution.js");
      const entry = extractJsEntrypoint(code);
      const fnName = entry?.fnName || "solution";
      let runnerSuffix = "";
      if (trimmedInput) {
        runnerSuffix = `
try {
  if (typeof ${fnName} === "function") {
    const __args = JSON.parse(${JSON.stringify(trimmedInput)});
    const __res = ${fnName}(...(Array.isArray(__args) ? __args : [__args]));
    if (__res !== undefined) console.log(JSON.stringify(__res));
  }
} catch (e) { console.error(e.message); }
`;
      } else {
        runnerSuffix = `
try {
  if (typeof ${fnName} === "function" && !${JSON.stringify(code)}.includes("console.log")) {
    const __res = ${fnName}();
    if (__res !== undefined) console.log(JSON.stringify(__res));
  }
} catch (e) {}
`;
      }
      fs.writeFileSync(file, `${code}\n${runnerSuffix}`);
      stdout = await runCommand(`node "${file}"`);
    } else if (language === "python") {
      const file = path.join(TEMP_DIR, "solution.py");
      const preamble = `from typing import List, Optional, Dict, Set, Tuple, Any\nfrom collections import defaultdict, Counter, deque\n`;
      const suffix = trimmedInput
        ? `
import json
try:
    __args = json.loads(${JSON.stringify(trimmedInput)})
    if "Solution" in globals() and isinstance(globals()["Solution"], type):
        __inst = globals()["Solution"]()
        __m = [getattr(__inst, k) for k in dir(__inst) if not k.startswith("_") and callable(getattr(__inst, k))][0]
        __res = __m(*(__args if isinstance(__args, list) else [__args]))
    else:
        __fn = [v for k, v in globals().items() if callable(v) and not k.startswith("__")][-1]
        __res = __fn(*(__args if isinstance(__args, list) else [__args]))
    if __res is not None:
        print(json.dumps(__res))
except Exception as e:
    print("Error:", e)
`
        : `
try:
    if "print(" not in ${JSON.stringify(code)}:
        __fns = [v for k, v in globals().items() if callable(v) and not k.startswith("__")]
        if __fns:
            __res = __fns[-1]()
            if __res is not None:
                print(__res)
except Exception:
    pass
`;
      fs.writeFileSync(file, `${preamble}${code}\n${suffix}`);
      stdout = await runPythonCommand(file);
    } else if (language === "java") {
      const hasMain = /public\s+static\s+void\s+main\s*\(/.test(code);
      if (hasMain) {
        const classMatch = code.match(/class\s+([A-Za-z0-9_]+)/);
        const className = classMatch ? classMatch[1] : "Solution";
        const javaFile = path.join(TEMP_DIR, `${className}.java`);
        const finalCode = code.includes("import java.")
          ? code
          : `import java.util.*;\n${code}`;
        fs.writeFileSync(javaFile, finalCode);
        await runCommand(`javac -J-Xms32m -J-Xmx192m "${javaFile}"`, 30000);
        stdout = await runCommand(`java -Xms16m -Xmx128m -cp "${TEMP_DIR}" ${className}`, 15000);
      } else {
        const solFile = path.join(TEMP_DIR, "Solution.java");
        const mainFile = path.join(TEMP_DIR, "Main.java");
        const wrappedSol = code.includes("class Solution")
          ? `import java.util.*;\n${code}`
          : `import java.util.*;\npublic class Solution {\n${code}\n}`;
        fs.writeFileSync(solFile, wrappedSol);
        fs.writeFileSync(
          mainFile,
          `public class Main { public static void main(String[] args) { System.out.print("Compiled successfully. Add a main() method or custom test to inspect output."); } }`
        );
        await runCommand(`javac -J-Xms32m -J-Xmx192m "${solFile}" "${mainFile}"`, 30000);
        stdout = await runCommand(`java -Xms16m -Xmx128m -cp "${TEMP_DIR}" Main`, 15000);
      }
    } else if (language === "cpp") {
      const cppFile = path.join(TEMP_DIR, "main.cpp");
      const isWindows = process.platform === "win32";
      const exeFile = path.join(TEMP_DIR, isWindows ? "solution.exe" : "solution");
      const hasMain = /\bint\s+main\s*\(/.test(code);
      const finalCode = hasMain
        ? `#include <iostream>\n#include <vector>\n#include <string>\n#include <unordered_map>\n#include <unordered_set>\n#include <algorithm>\nusing namespace std;\n${code}`
        : `#include <iostream>\n#include <vector>\n#include <string>\n#include <unordered_map>\n#include <unordered_set>\n#include <algorithm>\nusing namespace std;\n${code}\nint main(){ cout << "Compiled C++17 successfully."; return 0; }`;
      fs.writeFileSync(cppFile, finalCode);
      await runCommand(`g++ -O0 -std=c++17 "${cppFile}" -o "${exeFile}"`, 30000);
      stdout = await runCommand(`"${exeFile}"`, 15000);
    }

    return [
      {
        input: trimmedInput || "(IDE Run)",
        expected: undefined,
        output: stdout || "(Program finished with no output)",
        passed: true,
        status: "Executed",
        execTimeMs: Date.now() - startTime,
      },
    ];
  } catch (err) {
    return [
      {
        input: customInput || "(IDE Run)",
        expected: undefined,
        output: formatCompilerError(language, err),
        passed: false,
        status: "Runtime Error",
        execTimeMs: Date.now() - startTime,
      },
    ];
  } finally {
    try {
      if (fs.existsSync(TEMP_DIR)) {
        fs.rmSync(TEMP_DIR, { recursive: true, force: true });
      }
    } catch {
      // ignore cleanup error
    }
  }
};

export const runCode = async (
  { language, code, testCases, problemSlug = "" },
  callback
) => {
  const runId = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  const TEMP_DIR = path.join(os.tmpdir(), `codementor_runner_${runId}`);

  if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR, { recursive: true });
  }

  const results = [];

  try {
    if (language === "java" && Array.isArray(testCases) && testCases.length > 0) {
      const solutionFile = path.join(TEMP_DIR, "Solution.java");
      const mainFile = path.join(TEMP_DIR, "Main.java");

      let finalCode = code;
      if (!code.includes("class Solution")) {
        finalCode = `import java.util.*;\npublic class Solution {\n${code}\n}`;
      } else {
        finalCode = code.includes("import java.")
          ? code
          : `import java.util.*;\n${code}`;
      }
      fs.writeFileSync(solutionFile, finalCode);

      const sig = parseJavaSignature(code);
      const targetExpr = sig.isStatic ? "Solution" : "new Solution()";

      const caseMethods = testCases
        .map((tc, idx) => {
          const parsed = JSON.parse(tc.input);
          const argValues = Array.isArray(parsed) ? parsed : [parsed];
          const argDeclarations = argValues
            .map((v, aIdx) => {
              const pType = sig.params[aIdx]?.type || "";
              return `      var __arg${aIdx} = ${toJavaLiteral(v, pType)};`;
            })
            .join("\n");
          const argCallList = argValues.map((_, aIdx) => `__arg${aIdx}`).join(", ");
          const callStmt =
            sig.returnType === "void"
              ? `      ${targetExpr}.${sig.methodName}(${argCallList});\n      Object result = __arg0;`
              : `      Object result = ${targetExpr}.${sig.methodName}(${argCallList});`;

          return `  static void runCase${idx}(java.io.PrintStream realOut) {
    java.io.ByteArrayOutputStream baos = new java.io.ByteArrayOutputStream();
    java.io.PrintStream cap = new java.io.PrintStream(baos);
    System.setOut(cap);
    long t0 = System.nanoTime();
    try {
${argDeclarations}
${callStmt}
      cap.flush();
      long ms = Math.max(1L, (System.nanoTime() - t0) / 1000000L);
      System.setOut(realOut);
      realOut.println("__CM_CASE_${idx}_START__");
      realOut.println(ms);
      realOut.print(baos.toString());
      realOut.println("\\n__CM_CASE_${idx}_VAL__");
      realOut.println(toJson(result));
      realOut.println("__CM_CASE_${idx}_END__");
    } catch (Throwable e) {
      cap.flush();
      long ms = Math.max(1L, (System.nanoTime() - t0) / 1000000L);
      System.setOut(realOut);
      realOut.println("__CM_CASE_${idx}_START__");
      realOut.println(ms);
      realOut.print(baos.toString());
      realOut.println("\\n__CM_CASE_${idx}_VAL__");
      realOut.println("Runtime Error: " + (e.getMessage() != null ? e.getMessage() : e.toString()));
      realOut.println("__CM_CASE_${idx}_END__");
    }
  }`;
        })
        .join("\n");

      const mainCalls = testCases.map((_, idx) => `    runCase${idx}(realOut);`).join("\n");

      fs.writeFileSync(
        mainFile,
        `import java.util.*;
class TreeNode{
  int val;
  TreeNode left,right;
  TreeNode(int x){val=x;}
  TreeNode(int x, TreeNode l, TreeNode r){val=x; left=l; right=r;}
}
class ListNode{
  int val;
  ListNode next;
  ListNode(int x){val=x;}
  ListNode(int x, ListNode n){val=x; next=n;}
}
public class Main{
static TreeNode buildTree(Integer[] arr){
  if(arr==null || arr.length==0 || arr[0]==null) return null;
  TreeNode root=new TreeNode(arr[0]);
  Queue<TreeNode> q=new LinkedList<>();
  q.add(root);
  int i=1;
  while(!q.isEmpty() && i<arr.length){
    TreeNode node=q.poll();
    if(i<arr.length && arr[i]!=null){
      node.left=new TreeNode(arr[i]);
      q.add(node.left);
    }
    i++;
    if(i<arr.length && arr[i]!=null){
      node.right=new TreeNode(arr[i]);
      q.add(node.right);
    }
    i++;
  }
  return root;
}
static ListNode buildList(int[] arr){
  ListNode dummy=new ListNode(0);
  ListNode cur=dummy;
  for(int v:arr){
    cur.next=new ListNode(v);
    cur=cur.next;
  }
  return dummy.next;
}
static String jsonEscape(String s){
  if(s==null) return "null";
  return "\\"" + s.replace("\\\\","\\\\\\\\").replace("\\"","\\\\\\"") + "\\"";
}
static String toJson(Object obj){
  if(obj == null) return "null";
  if(obj instanceof Boolean || obj instanceof Number) return String.valueOf(obj);
  if(obj instanceof Character) return jsonEscape(String.valueOf(obj));
  if(obj instanceof String) return jsonEscape((String)obj);
  if(obj instanceof ListNode){
    List<Integer> list=new ArrayList<>();
    ListNode cur=(ListNode)obj;
    int steps=0;
    while(cur!=null && steps<10000){
      list.add(cur.val);
      cur=cur.next;
      steps++;
    }
    return list.toString().replace(" ","");
  }
  if(obj instanceof TreeNode){
    List<String> out=new ArrayList<>();
    Queue<TreeNode> q=new LinkedList<>();
    q.add((TreeNode)obj);
    while(!q.isEmpty() && out.size()<10000){
      TreeNode n=q.poll();
      if(n!=null){
        out.add(String.valueOf(n.val));
        q.add(n.left);
        q.add(n.right);
      } else {
        out.add("null");
      }
    }
    while(!out.isEmpty() && out.get(out.size()-1).equals("null")) out.remove(out.size()-1);
    return "[" + String.join(",", out) + "]";
  }
  if(obj instanceof int[]) return Arrays.toString((int[])obj).replace(" ","");
  if(obj instanceof long[]) return Arrays.toString((long[])obj).replace(" ","");
  if(obj instanceof double[]) return Arrays.toString((double[])obj).replace(" ","");
  if(obj instanceof boolean[]) return Arrays.toString((boolean[])obj).replace(" ","");
  if(obj instanceof char[]){
    char[] arr=(char[])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<arr.length;i++){
      if(i>0) sb.append(",");
      sb.append(jsonEscape(String.valueOf(arr[i])));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof String[]){
    String[] arr=(String[])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<arr.length;i++){
      if(i>0) sb.append(",");
      sb.append(jsonEscape(arr[i]));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof int[][]) return Arrays.deepToString((int[][])obj).replace(" ","");
  if(obj instanceof char[][]){
    char[][] mat=(char[][])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<mat.length;i++){
      if(i>0) sb.append(",");
      sb.append(toJson(mat[i]));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof String[][]){
    String[][] mat=(String[][])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<mat.length;i++){
      if(i>0) sb.append(",");
      sb.append(toJson(mat[i]));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof List<?>){
    List<?> list=(List<?>)obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<list.size();i++){
      if(i>0) sb.append(",");
      sb.append(toJson(list.get(i)));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof Object[]){
    Object[] arr=(Object[])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<arr.length;i++){
      if(i>0) sb.append(",");
      sb.append(toJson(arr[i]));
    }
    return sb.append("]").toString();
  }
  return jsonEscape(String.valueOf(obj));
}
${caseMethods}
public static void main(String[] args){
  java.io.PrintStream realOut = System.out;
${mainCalls}
}
}`
      );

      const batchStart = Date.now();
      try {
        await runCommand(
          `javac -J-Xms32m -J-Xmx192m "${solutionFile}" "${mainFile}"`,
          35000
        );
        const rawBatch = await runCommand(
          `java -Xms16m -Xmx128m -cp "${TEMP_DIR}" Main`,
          20000
        );

        testCases.forEach((tc, idx) => {
          const { input, output: expected } = tc;
          const startMarker = `__CM_CASE_${idx}_START__`;
          const valMarker = `__CM_CASE_${idx}_VAL__`;
          const endMarker = `__CM_CASE_${idx}_END__`;
          const sIdx = rawBatch.indexOf(startMarker);
          const vIdx = rawBatch.indexOf(valMarker);
          const eIdx = rawBatch.indexOf(endMarker);

          if (sIdx === -1 || vIdx === -1 || eIdx === -1) {
            results.push({
              input,
              expected,
              output: "Runtime Error: Case output missing",
              stdout: "",
              passed: false,
              status: "Runtime Error",
              execTimeMs: Date.now() - batchStart,
            });
            return;
          }

          const headBlock = rawBatch
            .slice(sIdx + startMarker.length, vIdx)
            .trim()
            .split(/\r?\n/);
          const caseMs = parseInt(headBlock[0], 10) || 1;
          const caseStdout = headBlock.slice(1).join("\n").trim();
          const actualOutput = rawBatch.slice(vIdx + valMarker.length, eIdx).trim();

          if (/^Runtime Error/i.test(actualOutput)) {
            results.push({
              input,
              expected,
              output: actualOutput,
              stdout: caseStdout,
              passed: false,
              status: "Runtime Error",
              execTimeMs: caseMs,
            });
          } else {
            const passed =
              expected !== undefined
                ? compareOutputs(actualOutput, expected, problemSlug)
                : true;
            results.push({
              input,
              expected,
              output: actualOutput,
              stdout: caseStdout,
              passed,
              status:
                expected === undefined
                  ? "Executed"
                  : passed
                  ? "Passed"
                  : "Wrong Answer",
              execTimeMs: caseMs,
            });
          }
        });
      } catch (err) {
        const msg = formatCompilerError("java", err);
        testCases.forEach((tc) => {
          results.push({
            input: tc.input,
            expected: tc.output,
            output: msg,
            stdout: "",
            passed: false,
            status: "Error",
            execTimeMs: Date.now() - batchStart,
          });
        });
      }
      callback(results);
      return;
    }

    if (language === "cpp" && Array.isArray(testCases) && testCases.length > 0) {
      const cppFile = path.join(TEMP_DIR, "main.cpp");
      const isWindows = process.platform === "win32";
      const exeFile = path.join(TEMP_DIR, isWindows ? "solution.exe" : "solution");
      const cppMeta = parseCppParams(code);

      const caseFns = testCases
        .map((tc, idx) => {
          const parsed = JSON.parse(tc.input);
          const argValues = Array.isArray(parsed) ? parsed : [parsed];
          const argDeclarations = argValues
            .map((v, aIdx) => `    auto __arg${aIdx} = ${toCppLiteral(v, cppMeta.params[aIdx] || "")};`)
            .join("\n");
          const argList = argValues.map((_, aIdx) => `__arg${aIdx}`).join(", ");
          const caller = cppMeta.hasSolutionClass ? `    Solution __sol;\n` : "";
          const invokeExpr = cppMeta.hasSolutionClass
            ? `__sol.${cppMeta.fnName}(${argList})`
            : `${cppMeta.fnName}(${argList})`;
          const invokeBlock =
            cppMeta.returnType === "void"
              ? `${caller}    ${invokeExpr};\n    printResult(__arg0);`
              : `${caller}    auto result = ${invokeExpr};\n    printResult(result);`;

          return `void __cm_case_${idx}() {
    cout << "__CM_CASE_${idx}_START__" << "\\n";
    try {
${argDeclarations}
${invokeBlock}
        cout << "\\n__CM_CASE_${idx}_END__\\n";
    } catch (...) {
        cout << "Runtime Error\\n__CM_CASE_${idx}_END__\\n";
    }
}`;
        })
        .join("\n");

      const caseCalls = testCases.map((_, idx) => `    __cm_case_${idx}();`).join("\n");

      fs.writeFileSync(
        cppFile,
        `#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <map>
#include <set>
#include <algorithm>
#include <stack>
#include <queue>
#include <cmath>
using namespace std;

void printResult(const bool& b) { cout << (b ? "true" : "false"); }
void printResult(const char& c) { cout << "\\"" << string(1, c) << "\\""; }
void printResult(const string& s) { cout << "\\"" << s << "\\""; }
template<typename T>
void printResult(const T& t) { cout << t; }
template<typename T>
void printResult(const vector<T>& v) {
    cout << "[";
    for(size_t i = 0; i < v.size(); i++) {
        printResult(v[i]);
        if(i != v.size() - 1) cout << ",";
    }
    cout << "]";
}

${code}

${caseFns}

int main() {
${caseCalls}
    return 0;
}
`
      );

      const batchStart = Date.now();
      try {
        await runCommand(`g++ -O0 -std=c++17 "${cppFile}" -o "${exeFile}"`, 35000);
        const rawBatch = await runCommand(`"${exeFile}"`, 20000);

        testCases.forEach((tc, idx) => {
          const { input, output: expected } = tc;
          const startMarker = `__CM_CASE_${idx}_START__`;
          const endMarker = `__CM_CASE_${idx}_END__`;
          const sIdx = rawBatch.indexOf(startMarker);
          const eIdx = rawBatch.indexOf(endMarker);

          if (sIdx === -1 || eIdx === -1) {
            results.push({
              input,
              expected,
              output: "Runtime Error",
              stdout: "",
              passed: false,
              status: "Runtime Error",
              execTimeMs: Date.now() - batchStart,
            });
            return;
          }

          const lines = rawBatch
            .slice(sIdx + startMarker.length, eIdx)
            .trim()
            .split(/\r?\n/);
          const actualOutput = lines.pop() || "";
          const caseStdout = lines.join("\n").trim();

          if (/^Runtime Error/i.test(actualOutput)) {
            results.push({
              input,
              expected,
              output: actualOutput,
              stdout: caseStdout,
              passed: false,
              status: "Runtime Error",
              execTimeMs: Math.max(1, Math.round((Date.now() - batchStart) / testCases.length)),
            });
          } else {
            const passed =
              expected !== undefined
                ? compareOutputs(actualOutput, expected, problemSlug)
                : true;
            results.push({
              input,
              expected,
              output: actualOutput,
              stdout: caseStdout,
              passed,
              status:
                expected === undefined
                  ? "Executed"
                  : passed
                  ? "Passed"
                  : "Wrong Answer",
              execTimeMs: Math.max(1, Math.round((Date.now() - batchStart) / testCases.length)),
            });
          }
        });
      } catch (err) {
        const msg = formatCompilerError("cpp", err);
        testCases.forEach((tc) => {
          results.push({
            input: tc.input,
            expected: tc.output,
            output: msg,
            stdout: "",
            passed: false,
            status: "Error",
            execTimeMs: Date.now() - batchStart,
          });
        });
      }
      callback(results);
      return;
    }

    for (const tc of testCases) {
      const { input, output: expected } = tc;
      let actualOutput = "";
      let userStdout = "";
      const startTime = Date.now();

      try {
        const parsed = JSON.parse(input);

        /* JAVASCRIPT */
        if (language === "javascript") {
          const file = path.join(TEMP_DIR, "solution.js");
          const entry = extractJsEntrypoint(code);
          if (!entry) {
            results.push({
              input,
              expected,
              output: "Runtime Error: No function found. Define e.g. function solution(...) or var solve = function(...).",
              passed: false,
              status: "Runtime Error",
              execTimeMs: Date.now() - startTime,
            });
            continue;
          }

          const wrapped = `
class ListNode{
  constructor(val=0,next=null){
    this.val=val;
    this.next=next;
  }
}

function buildList(arr){
  if(!Array.isArray(arr)) return null;
  let d=new ListNode(0),c=d;
  for(let v of arr){
    c.next=new ListNode(v);
    c=c.next;
  }
  return d.next;
}

function listToArray(head){
  let r=[], steps=0;
  while(head && steps<10000){
    r.push(head.val);
    head=head.next;
    steps++;
  }
  return r;
}

class TreeNode{
  constructor(val=0,l=null,r=null){
    this.val=val;
    this.left=l;
    this.right=r;
  }
}

function buildTree(arr){
  if(!Array.isArray(arr) || !arr.length || arr[0]===null) return null;
  let root=new TreeNode(arr[0]);
  let q=[root];
  let i=1;
  while(q.length && i<arr.length){
    let node=q.shift();
    if(i<arr.length && arr[i]!=null){
      node.left=new TreeNode(arr[i]);
      q.push(node.left);
    }
    i++;
    if(i<arr.length && arr[i]!=null){
      node.right=new TreeNode(arr[i]);
      q.push(node.right);
    }
    i++;
  }
  return root;
}

function treeToArray(root){
  if(!root) return [];
  const res=[], q=[root];
  while(q.length && res.length<10000){
    const n=q.shift();
    if(n){
      res.push(n.val);
      q.push(n.left);
      q.push(n.right);
    } else {
      res.push(null);
    }
  }
  while(res.length && res[res.length-1]===null) res.pop();
  return res;
}

${code}

try{
  let args = ${input};
  if(!Array.isArray(args)) args = [args];
  const paramNames = ${JSON.stringify(entry.paramNames)};
  const treeParamSet = new Set(["root","root1","root2","subRoot","p","q","node"]);
  const listParamSet = new Set(["head","headA","headB","list1","list2","l1","l2"]);

  const normalized = args.map((val, idx) => {
    if(!Array.isArray(val)) return val;
    const pName = paramNames[idx] || "";
    if(treeParamSet.has(pName) || (idx === 0 && (val.includes(null) || ${JSON.stringify(code)}.includes("TreeNode")) && pName !== "preorder" && pName !== "inorder")){
      return buildTree(val);
    }
    if(listParamSet.has(pName) || (idx === 0 && (${JSON.stringify(code)}.includes("ListNode") || pName === "head"))){
      return buildList(val);
    }
    return val;
  });

  if(typeof ${entry.fnName} !== "function"){
    console.log("${OUTPUT_MARKER}");
    console.log("Runtime Error: '${entry.fnName}' is not a function");
    process.exit();
  }

  let result = ${entry.fnName}(...normalized);
  let expectsArray = false;
  try {
    expectsArray = Array.isArray(JSON.parse(${JSON.stringify(expected ?? "null")}));
  } catch {}

  if(result === undefined && normalized.length > 0 && Array.isArray(normalized[0]) && expectsArray){
    result = normalized[0];
  } else if(result === undefined && normalized.length > 0 && normalized[0] instanceof ListNode && expectsArray){
    result = normalized[0];
  }

  console.log("${OUTPUT_MARKER}");
  if(result === undefined){
    console.log("Runtime Error: Function returned undefined");
  } else if(result instanceof ListNode){
    console.log(JSON.stringify(listToArray(result)));
  } else if(result instanceof TreeNode){
    console.log(JSON.stringify(treeToArray(result)));
  } else {
    console.log(JSON.stringify(result));
  }
}catch(e){
  console.log("${OUTPUT_MARKER}");
  console.log("Runtime Error: " + (e && e.message ? e.message : String(e)));
}
`;
          fs.writeFileSync(file, wrapped);
          const rawOut = await runCommand(`node "${file}"`);
          const parts = splitMarkedOutput(rawOut);
          userStdout = parts.stdout;
          actualOutput = parts.value;
        }

        /* PYTHON */
        else if (language === "python") {
          const file = path.join(TEMP_DIR, "solution.py");
          const safeInput = input.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
          const safeExpected = JSON.stringify(expected ?? null);

          const wrapped = `
import json, math, heapq, bisect, collections, functools, itertools, inspect, traceback
from typing import List, Optional, Dict, Set, Tuple, Any
from collections import defaultdict, Counter, deque, OrderedDict

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def buildList(arr):
    if not isinstance(arr, list):
        return None
    d = ListNode(0)
    c = d
    for v in arr:
        c.next = ListNode(v)
        c = c.next
    return d.next

def listToArray(head):
    r = []
    steps = 0
    while head and steps < 10000:
        r.append(head.val)
        head = head.next
        steps += 1
    return r

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def buildTree(arr):
    if not isinstance(arr, list) or not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    q = [root]
    i = 1
    while q and i < len(arr):
        n = q.pop(0)
        if i < len(arr) and arr[i] is not None:
            n.left = TreeNode(arr[i])
            q.append(n.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            n.right = TreeNode(arr[i])
            q.append(n.right)
        i += 1
    return root

def treeToArray(root):
    if not root:
        return []
    res, q = [], [root]
    while q and len(res) < 10000:
        n = q.pop(0)
        if n:
            res.append(n.val)
            q.append(n.left)
            q.append(n.right)
        else:
            res.append(None)
    while res and res[-1] is None:
        res.pop()
    return res

__cm_before = set(globals().keys())

${code}

try:
    args = json.loads('${safeInput}')
    if not isinstance(args, list):
        args = [args]

    fn = None
    if "solution" in globals() and callable(globals()["solution"]):
        fn = globals()["solution"]
    elif "Solution" in globals() and isinstance(globals()["Solution"], type):
        __inst = globals()["Solution"]()
        __methods = [name for name in globals()["Solution"].__dict__ if not name.startswith("_") and callable(getattr(__inst, name))]
        if __methods:
            fn = getattr(__inst, __methods[0])
    if fn is None:
        __new_funcs = [v for k, v in globals().items() if k not in __cm_before and callable(v) and not isinstance(v, type) and not k.startswith("_")]
        if __new_funcs:
            fn = __new_funcs[0]

    if fn is None:
        print("${OUTPUT_MARKER}")
        print("Runtime Error: No callable solution function or class Solution found")
    else:
        pnames = list(inspect.signature(fn).parameters.keys())
        tree_params = {"root","root1","root2","subRoot","p","q","node"}
        list_params = {"head","headA","headB","list1","list2","l1","l2"}

        new_args = []
        for idx, val in enumerate(args):
            pname = pnames[idx] if idx < len(pnames) else ""
            if isinstance(val, list):
                if pname in tree_params or (idx == 0 and (None in val or "TreeNode" in ${JSON.stringify(code)}) and pname not in ["preorder","inorder"]):
                    new_args.append(buildTree(val))
                elif pname in list_params or (idx == 0 and ("ListNode" in ${JSON.stringify(code)} or pname == "head")):
                    new_args.append(buildList(val))
                else:
                    new_args.append(val)
            else:
                new_args.append(val)

        res = fn(*new_args)
        __expected_raw = ${safeExpected}
        __expects_array = False
        if isinstance(__expected_raw, str):
            try:
                __expects_array = isinstance(json.loads(__expected_raw), list)
            except Exception:
                __expects_array = False

        if res is None and len(new_args) > 0 and isinstance(new_args[0], (list, ListNode)) and __expects_array:
            res = new_args[0]

        print("${OUTPUT_MARKER}")
        if res is None:
            print("Runtime Error: Function returned None")
        elif isinstance(res, ListNode):
            print(json.dumps(listToArray(res)))
        elif isinstance(res, TreeNode):
            print(json.dumps(treeToArray(res)))
        else:
            print(json.dumps(res))
except Exception as e:
    print("${OUTPUT_MARKER}")
    print("Runtime Error: " + str(e))
`;
          fs.writeFileSync(file, wrapped);
          const rawOut = await runPythonCommand(file);
          const parts = splitMarkedOutput(rawOut);
          userStdout = parts.stdout;
          actualOutput = parts.value;
        }

        /* JAVA */
        else if (language === "java") {
          const solutionFile = path.join(TEMP_DIR, "Solution.java");
          const mainFile = path.join(TEMP_DIR, "Main.java");

          let finalCode = code;
          if (!code.includes("class Solution")) {
            finalCode = `import java.util.*;\npublic class Solution {\n${code}\n}`;
          } else {
            finalCode = code.includes("import java.")
              ? code
              : `import java.util.*;\n${code}`;
          }
          fs.writeFileSync(solutionFile, finalCode);

          const sig = parseJavaSignature(code);
          const targetExpr = sig.isStatic ? "Solution" : "new Solution()";
          const argValues = Array.isArray(parsed) ? parsed : [parsed];

          const argDeclarations = argValues
            .map((v, idx) => {
              const pType = sig.params[idx]?.type || "";
              const expr = toJavaLiteral(v, pType);
              return `    var __arg${idx} = ${expr};`;
            })
            .join("\n");

          const argCallList = argValues.map((_, idx) => `__arg${idx}`).join(", ");
          const callStatement =
            sig.returnType === "void"
              ? `    ${targetExpr}.${sig.methodName}(${argCallList});\n    Object result = __arg0;`
              : `    Object result = ${targetExpr}.${sig.methodName}(${argCallList});`;

          fs.writeFileSync(
            mainFile,
            `import java.util.*;
class TreeNode{
  int val;
  TreeNode left,right;
  TreeNode(int x){val=x;}
  TreeNode(int x, TreeNode l, TreeNode r){val=x; left=l; right=r;}
}
class ListNode{
  int val;
  ListNode next;
  ListNode(int x){val=x;}
  ListNode(int x, ListNode n){val=x; next=n;}
}
public class Main{
static TreeNode buildTree(Integer[] arr){
  if(arr==null || arr.length==0 || arr[0]==null) return null;
  TreeNode root=new TreeNode(arr[0]);
  Queue<TreeNode> q=new LinkedList<>();
  q.add(root);
  int i=1;
  while(!q.isEmpty() && i<arr.length){
    TreeNode node=q.poll();
    if(i<arr.length && arr[i]!=null){
      node.left=new TreeNode(arr[i]);
      q.add(node.left);
    }
    i++;
    if(i<arr.length && arr[i]!=null){
      node.right=new TreeNode(arr[i]);
      q.add(node.right);
    }
    i++;
  }
  return root;
}
static ListNode buildList(int[] arr){
  ListNode dummy=new ListNode(0);
  ListNode cur=dummy;
  for(int v:arr){
    cur.next=new ListNode(v);
    cur=cur.next;
  }
  return dummy.next;
}
static String jsonEscape(String s){
  if(s==null) return "null";
  return "\\"" + s.replace("\\\\","\\\\\\\\").replace("\\"","\\\\\\"") + "\\"";
}
static String toJson(Object obj){
  if(obj == null) return "null";
  if(obj instanceof Boolean || obj instanceof Number) return String.valueOf(obj);
  if(obj instanceof Character) return jsonEscape(String.valueOf(obj));
  if(obj instanceof String) return jsonEscape((String)obj);
  if(obj instanceof ListNode){
    List<Integer> list=new ArrayList<>();
    ListNode cur=(ListNode)obj;
    int steps=0;
    while(cur!=null && steps<10000){
      list.add(cur.val);
      cur=cur.next;
      steps++;
    }
    return list.toString().replace(" ","");
  }
  if(obj instanceof TreeNode){
    List<String> out=new ArrayList<>();
    Queue<TreeNode> q=new LinkedList<>();
    q.add((TreeNode)obj);
    while(!q.isEmpty() && out.size()<10000){
      TreeNode n=q.poll();
      if(n!=null){
        out.add(String.valueOf(n.val));
        q.add(n.left);
        q.add(n.right);
      } else {
        out.add("null");
      }
    }
    while(!out.isEmpty() && out.get(out.size()-1).equals("null")) out.remove(out.size()-1);
    return "[" + String.join(",", out) + "]";
  }
  if(obj instanceof int[]){
    return Arrays.toString((int[])obj).replace(" ","");
  }
  if(obj instanceof long[]){
    return Arrays.toString((long[])obj).replace(" ","");
  }
  if(obj instanceof double[]){
    return Arrays.toString((double[])obj).replace(" ","");
  }
  if(obj instanceof boolean[]){
    return Arrays.toString((boolean[])obj).replace(" ","");
  }
  if(obj instanceof char[]){
    char[] arr=(char[])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<arr.length;i++){
      if(i>0) sb.append(",");
      sb.append(jsonEscape(String.valueOf(arr[i])));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof String[]){
    String[] arr=(String[])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<arr.length;i++){
      if(i>0) sb.append(",");
      sb.append(jsonEscape(arr[i]));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof int[][]){
    return Arrays.deepToString((int[][])obj).replace(" ","");
  }
  if(obj instanceof char[][]){
    char[][] mat=(char[][])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<mat.length;i++){
      if(i>0) sb.append(",");
      sb.append(toJson(mat[i]));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof String[][]){
    String[][] mat=(String[][])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<mat.length;i++){
      if(i>0) sb.append(",");
      sb.append(toJson(mat[i]));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof List<?>){
    List<?> list=(List<?>)obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<list.size();i++){
      if(i>0) sb.append(",");
      sb.append(toJson(list.get(i)));
    }
    return sb.append("]").toString();
  }
  if(obj instanceof Object[]){
    Object[] arr=(Object[])obj;
    StringBuilder sb=new StringBuilder("[");
    for(int i=0;i<arr.length;i++){
      if(i>0) sb.append(",");
      sb.append(toJson(arr[i]));
    }
    return sb.append("]").toString();
  }
  return jsonEscape(String.valueOf(obj));
}
public static void main(String[] args){
  try{
${argDeclarations}
${callStatement}
    System.out.println("${OUTPUT_MARKER}");
    System.out.print(toJson(result));
  } catch(Exception e){
    System.out.println("${OUTPUT_MARKER}");
    System.out.print("Runtime Error: " + e.getMessage());
  }
}
}`
          );

          await runCommand(`javac "${solutionFile}" "${mainFile}"`);
          const rawOut = await runCommand(`java -cp "${TEMP_DIR}" Main`);
          const parts = splitMarkedOutput(rawOut);
          userStdout = parts.stdout;
          actualOutput = parts.value;
        }

        /* C++ */
        else if (language === "cpp") {
          const cppFile = path.join(TEMP_DIR, "main.cpp");
          const isWindows = process.platform === "win32";
          const exeFile = path.join(TEMP_DIR, isWindows ? "solution.exe" : "solution");

          const cppMeta = parseCppParams(code);
          const argValues = Array.isArray(parsed) ? parsed : [parsed];
          const argDeclarations = argValues
            .map((v, idx) => {
              const pSpec = cppMeta.params[idx] || "";
              return `    auto __arg${idx} = ${toCppLiteral(v, pSpec)};`;
            })
            .join("\n");
          const argList = argValues.map((_, idx) => `__arg${idx}`).join(", ");
          const caller = cppMeta.hasSolutionClass
            ? `Solution __sol;\n    `
            : "";
          const invokeExpr = cppMeta.hasSolutionClass
            ? `__sol.${cppMeta.fnName}(${argList})`
            : `${cppMeta.fnName}(${argList})`;
          const invokeBlock =
            cppMeta.returnType === "void"
              ? `${caller}    ${invokeExpr};\n    printResult(__arg0);`
              : `${caller}    auto result = ${invokeExpr};\n    printResult(result);`;

          const wrapped = `
#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <map>
#include <set>
#include <algorithm>
#include <stack>
#include <queue>
#include <cmath>
using namespace std;

void printResult(const bool& b) { cout << (b ? "true" : "false"); }
void printResult(const char& c) { cout << "\\"" << string(1, c) << "\\""; }
void printResult(const string& s) { cout << "\\"" << s << "\\""; }
template<typename T>
void printResult(const T& t) { cout << t; }

template<typename T>
void printResult(const vector<T>& v) {
    cout << "[";
    for(size_t i = 0; i < v.size(); i++) {
        printResult(v[i]);
        if(i != v.size() - 1) cout << ",";
    }
    cout << "]";
}

${code}

int main() {
    try {
${argDeclarations}
    cout << "${OUTPUT_MARKER}" << "\\n";
${invokeBlock}
    } catch(...) {
        cout << "${OUTPUT_MARKER}" << "\\nRuntime Error";
    }
    return 0;
}
`;
          fs.writeFileSync(cppFile, wrapped);
          await runCommand(`g++ -std=c++17 "${cppFile}" -o "${exeFile}"`);
          const rawOut = await runCommand(`"${exeFile}"`);
          const parts = splitMarkedOutput(rawOut);
          userStdout = parts.stdout;
          actualOutput = parts.value;
        }

        const execTimeMs = Date.now() - startTime;

        if (/^Runtime Error/i.test(actualOutput)) {
          results.push({
            input,
            expected,
            output: actualOutput,
            stdout: userStdout,
            passed: false,
            status: "Runtime Error",
            execTimeMs,
          });
        } else {
          const passed =
            expected !== undefined
              ? compareOutputs(actualOutput, expected, problemSlug)
              : true;
          results.push({
            input,
            expected,
            output: actualOutput,
            stdout: userStdout,
            passed,
            status:
              expected === undefined
                ? "Executed"
                : passed
                ? "Passed"
                : "Wrong Answer",
            execTimeMs,
          });
        }
      } catch (err) {
        results.push({
          input,
          expected,
          output: formatCompilerError(language, err),
          stdout: userStdout,
          passed: false,
          status: "Error",
          execTimeMs: Date.now() - startTime,
        });
      }
    }
  } finally {
    try {
      if (fs.existsSync(TEMP_DIR)) {
        fs.rmSync(TEMP_DIR, { recursive: true, force: true });
      }
    } catch (e) {
      console.error("Cleanup error:", e);
    }
  }

  callback(results);
};
