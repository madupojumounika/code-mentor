import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  getGoogleConfig,
  googleAuth,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/google-config", getGoogleConfig);
router.post("/google", googleAuth);
router.get("/profile", protect, getProfile);

export default router;
