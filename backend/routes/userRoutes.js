import express from "express";
import {
  getProfile,
  updateProfile,
  updateProblemStatus,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.post("/problem-status", protect, updateProblemStatus);

export default router;
