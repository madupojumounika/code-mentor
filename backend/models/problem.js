import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    pattern: { type: String, required: true },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
    sheets: { type: [String], default: ["Pattern-Wise Main"] },
    platform: { type: String, default: "LeetCode" },
    externalUrl: { type: String, required: true },
    companies: { type: [String], default: [] },
    description: { type: String, default: "" },
    constraints: { type: [String], default: [] },
    hints: { type: [String], default: [] },
    optimalTime: { type: String, default: "O(n)" },
    optimalSpace: { type: String, default: "O(1)" },
    starterCode: { type: Object, default: {} },
    testCases: { type: Array, default: [] },
  },
  { timestamps: true }
);

let Problem;
try {
  Problem = mongoose.model("Problem");
} catch (err) {
  Problem = mongoose.model("Problem", problemSchema);
}

export default Problem;
