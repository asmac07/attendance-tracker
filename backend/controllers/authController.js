import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Teacher from "../models/Teacher.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ONE_DAY = 24 * 60 * 60 * 1000;

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
};

const cleanText = (value) => (typeof value === "string" ? value.trim() : "");

const formatTeacher = (teacher) => ({
  teacherId: teacher._id,
  name: teacher.name,
  email: teacher.email,
});

const sendEmailTaken = (res) =>
  res.status(409).json({
    success: false,
    message: "Email is already registered.",
    data: null,
  });

export const register = async (req, res) => {
  const name = cleanText(req.body?.name);
  const email = cleanText(req.body?.email).toLowerCase();
  const password = req.body?.password;

  const isValid =
    name &&
    EMAIL_PATTERN.test(email) &&
    typeof password === "string" &&
    password.length >= 8;

  if (!isValid) {
    return res.status(400).json({
      success: false,
      message:
        "Name, a valid email, and a password of at least 8 characters are required.",
      data: null,
    });
  }

  const existingTeacher = await Teacher.findOne({ email });

  if (existingTeacher) {
    return sendEmailTaken(res);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const teacher = await Teacher.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful.",
      data: formatTeacher(teacher),
    });
  } catch (error) {
    if (error.code === 11000) {
      return sendEmailTaken(res);
    }

    throw error;
  }
};

export const login = async (req, res) => {
  const email = cleanText(req.body?.email).toLowerCase();
  const password = req.body?.password;

  if (!email || typeof password !== "string" || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
      data: null,
    });
  }

  const teacher = await Teacher.findOne({ email }).select("+password");
  const isMatch =
    teacher && (await bcrypt.compare(password, teacher.password));

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password.",
      data: null,
    });
  }

  const token = jwt.sign(
    { teacherId: teacher._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("token", token, { ...cookieOptions, maxAge: ONE_DAY });

  return res.status(200).json({
    success: true,
    message: "Login successful.",
    data: formatTeacher(teacher),
  });
};

export const logout = (req, res) => {
  res.clearCookie("token", cookieOptions);

  return res.status(200).json({
    success: true,
    message: "Logout successful.",
    data: null,
  });
};

export const getProfile = async (req, res) => {
  const teacher = await Teacher.findById(req.teacherId);

  if (!teacher) {
    return res.status(401).json({
      success: false,
      message: "Not logged in.",
      data: null,
    });
  }

  return res.status(200).json({
    success: true,
    message: "Profile fetched successfully.",
    data: formatTeacher(teacher),
  });
};