import mongoose from "mongoose";

const assessmentResultSchema = new mongoose.Schema(
  {
    assessmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Assessment", required: true },
    assessmentTitle: { type: String, required: true },
    assessmentType: { type: String, required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    studentName: { type: String, required: true },
    course: { type: String },
    submissionId: { type: mongoose.Schema.Types.ObjectId, ref: "Submission" },
    score: { type: Number, required: true },
    maxScore: { type: Number, required: true },
    percentage: { type: Number, required: true },
    grade: { type: String }, // A, B, C, D, F
    status: { 
      type: String, 
      enum: ["passed", "failed", "pending"], 
      default: "pending" 
    },
    completedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("AssessmentResult", assessmentResultSchema);
