import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false },
    googleId: { type: String, sparse: true },
    avatar: { type: String, default: "" },
    authProvider: { type: String, enum: ["local", "google"], default: "local" },

    targetRole: { type: String, default: "Software Engineer" },
    preferredLanguage: { type: String, default: "javascript" },
    bio: { type: String, default: "" },

    problemsSolved: { type: Number, default: 0 },
    solvedProblemIds: { type: [String], default: [] },
    bookmarkedProblemIds: { type: [String], default: [] },
    revisionProblemIds: { type: [String], default: [] },
    problemNotes: [
      {
        problemId: String,
        note: String,
      },
    ],
    totalScore: { type: Number, default: 0 },
    avgScore: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastSolvedDate: { type: String, default: "" },

    skills: [
      {
        name: String,
        score: Number,
      },
    ],

    recentActivity: [String],
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);
