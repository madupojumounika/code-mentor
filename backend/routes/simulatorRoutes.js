import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  runCodeOnly,
  submitCode,
  getAllProblems,
  getProblemById,
  getUserSubmissions,
  getSubmissionById,
} from "../controllers/simulatorController.js";

const router = express.Router();

// Problems
router.get("/problems", getAllProblems);
router.get("/problem/:id", getProblemById);

// Run & Submit
router.post("/run", runCodeOnly);
router.post("/submit", protect, submitCode);

// Submission history
router.get("/submissions", protect, getUserSubmissions);
router.get("/submissions/:id", protect, getSubmissionById);

export default router;
