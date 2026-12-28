import express from "express";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";
import requireAuth from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", getStudents);
router.post("/", addStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;