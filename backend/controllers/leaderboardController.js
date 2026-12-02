import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const getLeaderboard = async (req, res) => {
  try {
    let currentUserId = null;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      try {
        const token = req.headers.authorization.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        currentUserId = String(decoded.id);
      } catch {
        currentUserId = null;
      }
    }

    const users = await User.find({})
      .select("name targetRole problemsSolved avgScore totalScore streak skills createdAt")
      .sort({ problemsSolved: -1, totalScore: -1, avgScore: -1, createdAt: 1 })
      .limit(50);

    const leaderboard = users.map((u, idx) => {
      const topSkill =
        u.skills && u.skills.length
          ? [...u.skills].sort((a, b) => (b.score || 0) - (a.score || 0))[0]?.name
          : "Getting Started";

      return {
        rank: idx + 1,
        userId: String(u._id),
        name: u.name,
        targetRole: u.targetRole || "Software Engineer",
        problemsSolved: u.problemsSolved || 0,
        avgScore: u.avgScore || 0,
        totalScore: u.totalScore || 0,
        streak: u.streak || 0,
        topSkill,
        isCurrentUser: currentUserId === String(u._id),
      };
    });

    const currentUserEntry =
      leaderboard.find((entry) => entry.isCurrentUser) || null;

    res.json({
      leaderboard,
      currentUser: currentUserEntry,
      totalParticipants: leaderboard.length,
    });
  } catch (err) {
    console.error("Leaderboard error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
