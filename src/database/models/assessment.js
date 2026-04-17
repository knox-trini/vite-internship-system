import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  questionType: { 
    type: String, 
    enum: ["multiple_choice", "true_false", "short_answer", "essay"], 
    required: true 
  },
  options: [{ type: String }],
  correctAnswer: { type: String },
  points: { type: Number, default: 1 },
});

const assessmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    type: { 
      type: String, 
      enum: ["quiz", "homework", "test", "exam", "assignment", "project"], 
      required: true 
    },
    course: { type: String },
    deadline: { type: Date, required: true },
    maxScore: { type: Number, required: true },
    passingScore: { type: Number, default: 60 },
    timeLimit: { type: Number, default: 0 }, // in minutes, 0 = no limit
    questions: [questionSchema],
    createdBy: { type: String, required: true },
    assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    status: { 
      type: String, 
      enum: ["draft", "published", "closed"], 
      default: "draft" 
    },
    allowMultipleAttempts: { type: Boolean, default: false },
    showCorrectAnswers: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Assessment", assessmentSchema);
