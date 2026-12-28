import express from "express";
import {
  register,
  login,
  logout,
  getProfile,
} from "../controllers/authController.js";
import requireAuth from "../middleware/authMiddleware.js";
import authLimiter from "../middleware/rateLimitMiddleware.js";

const router = express.Router();

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.post("/logout", logout);
router.get("/profile", requireAuth, getProfile);

export default router;