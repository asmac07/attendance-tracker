import mongoose from "mongoose";
import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";

const DUPLICATE_KEY = 11000;

const cleanText = (value) => (typeof value === "string" ? value.trim() : "");

const readStudent = (body) => ({
  name: cleanText(body?.name),
  rollNo: cleanText(body?.rollNo),
  className: cleanText(body?.className).toUpperCase(),
});

const isComplete = ({ name, rollNo, className }) =>
  Boolean(name && rollNo && className);

const formatStudent = (student) => ({
  studentId: student._id,
  name: student.name,
  rollNo: student.rollNo,
  className: student.className,
});

const sendError = (res, status, message) =>
  res.status(status).json({ success: false, message, data: null });

export const getStudents = async (req, res) => {
  const students = await Student.find({ teacher: req.teacherId })
    .sort({ className: 1, rollNo: 1 })
    .collation({ locale: "en", numericOrdering: true });

  return res.status(200).json({
    success: true,
    message: "Students fetched successfully.",
    data: students.map(formatStudent),
  });
};

export const addStudent = async (req, res) => {
  const details = readStudent(req.body);

  if (!isComplete(details)) {
    return sendError(res, 400, "Name, roll number, and class are required.");
  }

  try {
    const student = await Student.create({
      ...details,
      teacher: req.teacherId,
    });

    return res.status(201).json({
      success: true,
      message: "Student added successfully.",
      data: formatStudent(student),
    });
  } catch (error) {
    if (error.code === DUPLICATE_KEY) {
      return sendError(res, 409, "Roll number already exists in this class.");
    }

    throw error;
  }
};

export const updateStudent = async (req, res) => {
  const { id } = req.params;
  const details = readStudent(req.body);

  if (!mongoose.isValidObjectId(id) || !isComplete(details)) {
    return sendError(res, 400, "Invalid student ID or missing details.");
  }

  try {
    const student = await Student.findOneAndUpdate(
      { _id: id, teacher: req.teacherId },
      { $set: details },
      { returnDocument: "after", runValidators: true }
    );

    if (!student) {
      return sendError(res, 404, "Student not found.");
    }

    return res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      data: formatStudent(student),
    });
  } catch (error) {
    if (error.code === DUPLICATE_KEY) {
      return sendError(res, 409, "Roll number already exists in this class.");
    }

    throw error;
  }
};

export const deleteStudent = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return sendError(res, 400, "Invalid student ID.");
  }

  const student = await Student.findOneAndDelete({
    _id: id,
    teacher: req.teacherId,
  });

  if (!student) {
    return sendError(res, 404, "Student not found.");
  }

  await Attendance.deleteMany({ student: id });

  return res.status(200).json({
    success: true,
    message: "Student deleted successfully.",
    data: null,
  });
};