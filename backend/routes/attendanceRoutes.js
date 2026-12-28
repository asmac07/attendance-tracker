import express from "express";
import {
  getAttendance,
  saveAttendance,
  getSummary,
} from "../controllers/attendanceController.js";
import requireAuth from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", getAttendance);
router.put("/", saveAttendance);
router.get("/summary", getSummary);

export default router;