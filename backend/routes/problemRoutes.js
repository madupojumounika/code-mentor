import express from "express";
import {
  getAllProblems,
  getProblemById,
  getLeetCodeDaily,
  getCodeforcesProblems,
  importFromLeetCode,
} from "../controllers/problemController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllProblems);
router.get("/live/daily", getLeetCodeDaily);
router.get("/live/codeforces", getCodeforcesProblems);
router.post("/import-leetcode", protect, importFromLeetCode);
router.get("/:id", getProblemById);

export default router;
