
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, required: true },
    description: { type: String },
    deadline: { type: Date, required: true },
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    assignedBy: { type: String },
    course: { type: String },
    score: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
