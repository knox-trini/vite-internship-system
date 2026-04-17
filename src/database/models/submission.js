import mongoose from "mongoose";

const answerSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
  answer: { type: String, required: true },
  isCorrect: { type: Boolean, default: false },
  pointsEarned: { type: Number, default: 0 },
  feedback: { type: String },
});

const submissionSchema = new mongoose.Schema(
  {
    assessmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Assessment", required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    studentName: { type: String, required: true },
    answers: [answerSchema],
    totalScore: { type: Number, default: 0 },
    maxPossibleScore: { type: Number, required: true },
    percentage: { type: Number, default: 0 },
    status: { 
      type: String, 
      enum: ["in_progress", "submitted", "graded", "late"], 
      default: "in_progress" 
    },
    timeSpent: { type: Number, default: 0 }, // in minutes
    startedAt: { type: Date, default: Date.now },
    submittedAt: { type: Date },
    attemptNumber: { type: Number, default: 1 },
    gradedBy: { type: String },
    gradedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);
