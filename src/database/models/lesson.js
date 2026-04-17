
import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String },
    duration: { type: String },
    status: { type: String, enum: ["Published", "Draft"], default: "Draft" },
    students: { type: Number, default: 0 },
    content: { type: String },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  },
  { timestamps: true }
);

export default mongoose.model("Lesson", lessonSchema);
