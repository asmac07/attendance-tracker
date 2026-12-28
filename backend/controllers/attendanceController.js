import mongoose from "mongoose";
import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";

const TIME_ZONE = "Asia/Kolkata";
const STATUSES = ["present", "absent"];

const sendError = (res, status, message) =>
  res.status(status).json({ success: false, message, data: null });

const getToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date());

const isValidDate = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);

  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
};

const isValidRecord = (record) =>
  typeof record?.studentId === "string" &&
  mongoose.isValidObjectId(record.studentId) &&
  STATUSES.includes(record.status);

export const getAttendance = async (req, res) => {
  const { date } = req.query;

  if (!isValidDate(date)) {
    return sendError(res, 400, "A valid date is required.");
  }

  const studentIds = await Student.find({ teacher: req.teacherId }).distinct(
    "_id"
  );
  const records = await Attendance.find({
    date,
    student: { $in: studentIds },
  });

  return res.status(200).json({
    success: true,
    message: "Attendance fetched successfully.",
    data: {
      date,
      records: records.map((record) => ({
        studentId: record.student,
        status: record.status,
      })),
    },
  });
};

export const saveAttendance = async (req, res) => {
  const date = req.body?.date;
  const records = req.body?.records;

  const isValid =
    isValidDate(date) &&
    date <= getToday() &&
    Array.isArray(records) &&
    records.length > 0 &&
    records.every(isValidRecord);

  if (!isValid) {
    return sendError(res, 400, "Invalid attendance data.");
  }

  const studentIds = records.map((record) => record.studentId);

  if (new Set(studentIds).size !== studentIds.length) {
    return sendError(res, 400, "Invalid attendance data.");
  }

  const foundCount = await Student.countDocuments({
    _id: { $in: studentIds },
    teacher: req.teacherId,
  });

  if (foundCount !== studentIds.length) {
    return sendError(res, 404, "One or more students were not found.");
  }

  await Attendance.bulkWrite(
    records.map((record) => ({
      updateOne: {
        filter: { student: record.studentId, date },
        update: { $set: { status: record.status } },
        upsert: true,
      },
    }))
  );

  return res.status(200).json({
    success: true,
    message: "Attendance saved successfully.",
    data: null,
  });
};

export const getSummary = async (req, res) => {
  const students = await Student.find({ teacher: req.teacherId })
    .sort({ className: 1, rollNo: 1 })
    .collation({ locale: "en", numericOrdering: true });

  const counts = await Attendance.aggregate([
    { $match: { student: { $in: students.map((student) => student._id) } } },
    {
      $group: {
        _id: "$student",
        totalDays: { $sum: 1 },
        presentDays: {
          $sum: { $cond: [{ $eq: ["$status", "present"] }, 1, 0] },
        },
      },
    },
  ]);

  const countByStudent = new Map(
    counts.map((count) => [count._id.toString(), count])
  );

  const data = students.map((student) => {
    const count = countByStudent.get(student._id.toString());
    const totalDays = count?.totalDays ?? 0;
    const presentDays = count?.presentDays ?? 0;

    return {
      studentId: student._id,
      name: student.name,
      rollNo: student.rollNo,
      className: student.className,
      presentDays,
      totalDays,
      percentage:
        totalDays === 0
          ? null
          : Math.round((presentDays / totalDays) * 10000) / 100,
    };
  });

  return res.status(200).json({
    success: true,
    message: "Attendance summary fetched successfully.",
    data,
  });
};