import jwt from "jsonwebtoken";

const requireAuth = (req, res, next) => {
  try {
    const token = req.cookies.token;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.teacherId = decoded.teacherId;
  } catch {
    return res.status(401).json({
      success: false,
      message: "Not logged in.",
      data: null,
    });
  }

  next();
};

export default requireAuth;