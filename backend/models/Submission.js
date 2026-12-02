import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    userId: { type: String },
    problemId: { type: String, required: true },
    problemTitle: { type: String },
    language: { type: String },
    code: { type: String },
    status: { type: String },
    passed: { type: Boolean },
    pattern: { type: String },
    difficulty: { type: String },
    score: { type: Number, default: 0 },
    execTimeMs: { type: Number, default: 0 },
    testResults: { type: Array, default: [] },
    feedback: { type: mongoose.Schema.Types.Mixed, default: null },
    mode: { type: String, default: "practice" },
    durationSeconds: { type: Number, default: 0 },
  },
  { timestamps: true }
);

let Submission;
try {
  Submission = mongoose.model("Submission");
} catch (err) {
  Submission = mongoose.model("Submission", submissionSchema);
}

export default Submission;
