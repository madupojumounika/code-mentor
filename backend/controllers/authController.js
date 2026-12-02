import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const serializeUser = (user) => ({
  _id: user._id,
  userId: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar || "",
  authProvider: user.authProvider || "local",
  targetRole: user.targetRole || "Software Engineer",
  preferredLanguage: user.preferredLanguage || "javascript",
  bio: user.bio || "",
  problemsSolved: user.problemsSolved || 0,
  avgScore: user.avgScore || 0,
  streak: user.streak || 0,
});

export const registerUser = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      token,
      ...serializeUser(user),
    });
  } catch (err) {
    console.error("Error in registerUser:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const rawEmail = String(req.body.email || "").trim();
    const normalizedEmail = rawEmail.toLowerCase();
    const password = String(req.body.password || "");

    const user =
      (await User.findOne({ email: normalizedEmail })) ||
      (await User.findOne({ email: rawEmail }));
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    if (!user.password) {
      return res.status(400).json({
        message: "This account uses Google Sign-In. Please continue with Google.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      ...serializeUser(user),
    });
  } catch (err) {
    console.error("Error in loginUser:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getGoogleConfig = (req, res) => {
  const clientId = String(process.env.GOOGLE_CLIENT_ID || "").trim();
  res.json({ enabled: Boolean(clientId), clientId });
};

export const googleAuth = async (req, res) => {
  try {
    const { credential, accessToken } = req.body || {};
    if (!credential && !accessToken) {
      return res.status(400).json({ message: "Google token is required" });
    }

    let profile = null;

    if (credential) {
      const resp = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(
          credential
        )}`
      );
      if (!resp.ok) {
        return res.status(401).json({ message: "Invalid Google credential" });
      }
      const data = await resp.json();
      const expectedAud = String(process.env.GOOGLE_CLIENT_ID || "").trim();
      if (expectedAud && data.aud !== expectedAud) {
        return res.status(401).json({ message: "Google client ID mismatch" });
      }
      if (data.email_verified !== "true" && data.email_verified !== true) {
        return res.status(401).json({ message: "Google email is not verified" });
      }
      profile = {
        googleId: data.sub,
        email: String(data.email || "").trim().toLowerCase(),
        name: String(data.name || data.email?.split("@")[0] || "Coder").trim(),
        avatar: data.picture || "",
      };
    } else {
      const resp = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!resp.ok) {
        return res.status(401).json({ message: "Invalid Google access token" });
      }
      const data = await resp.json();
      if (!data.email || data.email_verified === false) {
        return res.status(401).json({ message: "Google email is not verified" });
      }
      profile = {
        googleId: data.sub,
        email: String(data.email).trim().toLowerCase(),
        name: String(data.name || data.email.split("@")[0] || "Coder").trim(),
        avatar: data.picture || "",
      };
    }

    if (!profile?.email) {
      return res.status(400).json({ message: "Could not read Google email" });
    }

    let user =
      (profile.googleId && (await User.findOne({ googleId: profile.googleId }))) ||
      (await User.findOne({ email: profile.email }));

    if (!user) {
      user = await User.create({
        name: profile.name,
        email: profile.email,
        googleId: profile.googleId,
        avatar: profile.avatar,
        authProvider: "google",
      });
    } else {
      let dirty = false;
      if (profile.googleId && !user.googleId) {
        user.googleId = profile.googleId;
        dirty = true;
      }
      if (profile.avatar && !user.avatar) {
        user.avatar = profile.avatar;
        dirty = true;
      }
      if (dirty) await user.save();
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      token,
      ...serializeUser(user),
    });
  } catch (err) {
    console.error("Error in googleAuth:", err);
    res.status(500).json({ message: "Google authentication failed" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    console.error("Error in getProfile:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, targetRole, preferredLanguage, bio } = req.body;
    const user = await User.findById(req.user._id || req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (name && name.trim()) user.name = name.trim();
    if (targetRole !== undefined) user.targetRole = targetRole.trim() || "Software Engineer";
    if (preferredLanguage) user.preferredLanguage = preferredLanguage;
    if (bio !== undefined) user.bio = bio;

    await user.save();

    res.json({
      message: "Profile updated",
      user: serializeUser(user),
    });
  } catch (err) {
    console.error("Error in updateProfile:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateProblemStatus = async (req, res) => {
  try {
    const { problemId, action, note } = req.body;
    if (!problemId) {
      return res.status(400).json({ message: "problemId is required" });
    }

    const user = await User.findById(req.user._id || req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const pid = String(problemId);

    if (action === "toggleSolved") {
      const solved = new Set((user.solvedProblemIds || []).map(String));
      if (solved.has(pid)) {
        solved.delete(pid);
      } else {
        solved.add(pid);
        user.totalScore += 50;
        const today = new Date().toISOString().slice(0, 10);
        if (user.lastSolvedDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          user.streak = user.lastSolvedDate === yesterday ? (user.streak || 0) + 1 : 1;
          user.lastSolvedDate = today;
        }
      }
      user.solvedProblemIds = Array.from(solved);
      user.problemsSolved = user.solvedProblemIds.length;
    } else if (action === "toggleBookmark") {
      const bm = new Set((user.bookmarkedProblemIds || []).map(String));
      if (bm.has(pid)) bm.delete(pid);
      else bm.add(pid);
      user.bookmarkedProblemIds = Array.from(bm);
    } else if (action === "toggleRevision") {
      const rev = new Set((user.revisionProblemIds || []).map(String));
      if (rev.has(pid)) rev.delete(pid);
      else rev.add(pid);
      user.revisionProblemIds = Array.from(rev);
    } else if (action === "saveNote") {
      const existingIdx = (user.problemNotes || []).findIndex(
        (n) => String(n.problemId) === pid
      );
      if (existingIdx !== -1) {
        user.problemNotes[existingIdx].note = note || "";
      } else {
        user.problemNotes.push({ problemId: pid, note: note || "" });
      }
      user.markModified("problemNotes");
    }

    await user.save();

    res.json({
      solvedProblemIds: user.solvedProblemIds,
      bookmarkedProblemIds: user.bookmarkedProblemIds,
      revisionProblemIds: user.revisionProblemIds,
      problemNotes: user.problemNotes,
      problemsSolved: user.problemsSolved,
      streak: user.streak,
    });
  } catch (err) {
    console.error("updateProblemStatus error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
