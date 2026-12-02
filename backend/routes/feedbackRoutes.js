import { Router } from "express";
import { getAIFeedback, getRecentFeedbacks } from "../controllers/feedbackController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getRecentFeedbacks);
router.get("/:submissionId", protect, getAIFeedback);

export default router;
