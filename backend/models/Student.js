import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    rollNo: {
      type: String,
      required: true,
      trim: true,
    },
    className: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
  },
  { timestamps: true }
);

studentSchema.index({ teacher: 1, className: 1, rollNo: 1 }, { unique: true });

const Student = mongoose.model("Student", studentSchema);

export default Student;