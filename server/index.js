import express from "express";
import cors from "cors";
import { ExpressAuth } from "@auth/express";
import Google from "@auth/express/providers/google";
import Credentials from "@auth/express/providers/credentials";
import "dotenv/config";
import User from "../src/database/models/user.js";
import Student from "../src/database/models/student.js";
import Task from "../src/database/models/task.js";
import Lesson from "../src/database/models/lesson.js";
import Course from "../src/database/models/course.js";
import Assessment from "../src/database/models/assessment.js";
import Submission from "../src/database/models/submission.js";
import AssessmentResult from "../src/database/models/assessmentResult.js";
import { connectDB } from "../src/database/db.js";
import { fetch, Agent } from "undici";

// ✅ Custom fetch with longer timeout
const customFetch = (url, options) => {
  return fetch(url, {
    ...options,
    dispatcher: new Agent({
      connectTimeout: 30000,
      headersTimeout: 30000,
      bodyTimeout: 30000,
    }),
  });
};

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.set("trust proxy", true);
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(
  "/auth",
  ExpressAuth({
    providers: [
      Google({
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        authorization: {
          url: "https://accounts.google.com/o/oauth2/v2/auth",
          params: {
            prompt: "consent",
            access_type: "offline",
            response_type: "code",
          },
        },
        token: "https://oauth2.googleapis.com/token",
        userinfo: "https://www.googleapis.com/oauth2/v3/userinfo",
        issuer: "https://accounts.google.com",
        checks: ["none"], // ✅ disable pkce + state checks
        [Symbol.for("auth.js.custom-fetch")]: customFetch,
      }),
      Credentials({
        credentials: {
          email: { label: "Email", type: "email" },
          password: { label: "Password", type: "password" },
        },
        async authorize(credentials) {
          try {
            const user = await User.findOne({ email: credentials.email });
            if (!user) return null;
            const isValid = credentials.password === user.password;
            if (!isValid) return null;
            return {
              id: user._id.toString(),
              name: user.name,
              email: user.email,
              image: user.image,
            };
          } catch (err) {
            console.error("❌ Credentials auth error:", err);
            return null;
          }
        },
      }),
    ],

    secret: process.env.AUTH_SECRET,
    events: {
      async signIn({ user, account }) {
        try {
          const existingUser = await User.findOne({ email: user.email });
          if (!existingUser) {
            await User.create({
              name: user.name,
              email: user.email,
              image: user.image,
              provider: account.provider,
            });
            console.log("✅ New user saved to DB");
          } else {
            console.log("ℹ️ User already exists");
          }
        } catch (err) {
          console.error("❌ Error saving user:", err);
        }
      },
    },
    pages: {
      signIn: "http://localhost:5173/signin",
    },

    callbacks: {
      async redirect({ url }) {
        // Allow any localhost:5173 URL through
        if (url.startsWith("http://localhost:5173")) return url;
        return "http://localhost:5173";
      },
    },
    cookies: {
      pkceCodeVerifier: {
        name: "authjs.pkce.code_verifier",
        options: {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          secure: false, // ✅ false for localhost
          domain: "localhost",
        },
      },
      state: {
        name: "authjs.state",
        options: {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          secure: false,
          domain: "localhost",
        },
      },
      sessionToken: {
        name: "authjs.session-token",
        options: {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          secure: false,
          domain: "localhost",
        },
      },
    },

    trustHost: true,
  }),
);

app.use(express.json());

// Student CRUD routes
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    console.log("Fetched students:", students.length);
    res.json(students);
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    console.log("Fetched student:", student._id);
    res.json(student);
  } catch (error) {
    console.error("Error fetching student:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/students", async (req, res) => {
  try {
    console.log("Creating student:", req.body);
    const studentData = new Student(req.body);
    console.log(studentData);
    
    const student = await Student.create(studentData);
    console.log("Student created:", student._id);
    res.status(201).json(student);
  } catch (error) {
    console.error("Error creating student:", error.message);
    console.error("Validation errors:", error.errors);
    if (error.code === 11000) {
      return res.status(400).json({ error: "Email already exists" });
    }
    res.status(400).json({ error: error.message });
  }
});

app.put("/api/students/:id", async (req, res) => {
  try {
    console.log("Updating student:", req.params.id, req.body);
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ error: "Student not found" });
    console.log("Student updated:", student._id);
    res.json(student);
  } catch (error) {
    console.error("Error updating student:", error.message);
    if (error.code === 11000) {
      return res.status(400).json({ error: "Email already exists" });
    }
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/students/:id", async (req, res) => {
  try {
    console.log("Deleting student:", req.params.id);
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    console.log("Student deleted:", student._id);
    res.json({ message: "Student deleted" });
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ error: error.message });
  }
});

// Task CRUD routes
app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ deadline: 1 });
    res.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/tasks", async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(400).json({ error: error.message });
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Lesson CRUD routes
app.get("/api/lessons", async (req, res) => {
  try {
    const lessons = await Lesson.find();
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/lessons", async (req, res) => {
  try {
    const lesson = await Lesson.create(req.body);
    res.status(201).json(lesson);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put("/api/lessons/:id", async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!lesson) return res.status(404).json({ error: "Lesson not found" });
    res.json(lesson);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/lessons/:id", async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndDelete(req.params.id);
    if (!lesson) return res.status(404).json({ error: "Lesson not found" });
    res.json({ message: "Lesson deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Course CRUD routes
app.get("/api/courses", async (req, res) => {
  try {
    const courses = await Course.find().populate("lessons");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/courses", async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==========================
// ASSESSMENT ROUTES
// ==========================

// Get all assessments
app.get("/api/assessments", async (req, res) => {
  try {
    const assessments = await Assessment.find().sort({ createdAt: -1 });
    res.json(assessments);
  } catch (error) {
    console.error("Error fetching assessments:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get assessments for a specific student
app.get("/api/assessments/student/:studentId", async (req, res) => {
  try {
    const assessments = await Assessment.find({
      assignedTo: req.params.studentId,
      status: "published"
    }).sort({ deadline: 1 });
    res.json(assessments);
  } catch (error) {
    console.error("Error fetching student assessments:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get single assessment by ID
app.get("/api/assessments/:id", async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id);
    if (!assessment) return res.status(404).json({ error: "Assessment not found" });
    res.json(assessment);
  } catch (error) {
    console.error("Error fetching assessment:", error);
    res.status(500).json({ error: error.message });
  }
});

// Create new assessment
app.post("/api/assessments", async (req, res) => {
  try {
    const assessment = await Assessment.create(req.body);
    res.status(201).json(assessment);
  } catch (error) {
    console.error("Error creating assessment:", error);
    res.status(400).json({ error: error.message });
  }
});

// Update assessment
app.put("/api/assessments/:id", async (req, res) => {
  try {
    const assessment = await Assessment.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    if (!assessment) return res.status(404).json({ error: "Assessment not found" });
    res.json(assessment);
  } catch (error) {
    console.error("Error updating assessment:", error);
    res.status(400).json({ error: error.message });
  }
});

// Delete assessment
app.delete("/api/assessments/:id", async (req, res) => {
  try {
    const assessment = await Assessment.findByIdAndDelete(req.params.id);
    if (!assessment) return res.status(404).json({ error: "Assessment not found" });
    // Also delete related submissions
    await Submission.deleteMany({ assessmentId: req.params.id });
    await AssessmentResult.deleteMany({ assessmentId: req.params.id });
    res.json({ message: "Assessment deleted" });
  } catch (error) {
    console.error("Error deleting assessment:", error);
    res.status(500).json({ error: error.message });
  }
});

// Publish assessment
app.put("/api/assessments/:id/publish", async (req, res) => {
  try {
    const assessment = await Assessment.findByIdAndUpdate(
      req.params.id,
      { status: "published" },
      { new: true }
    );
    if (!assessment) return res.status(404).json({ error: "Assessment not found" });
    res.json(assessment);
  } catch (error) {
    console.error("Error publishing assessment:", error);
    res.status(500).json({ error: error.message });
  }
});

// Close assessment
app.put("/api/assessments/:id/close", async (req, res) => {
  try {
    const assessment = await Assessment.findByIdAndUpdate(
      req.params.id,
      { status: "closed" },
      { new: true }
    );
    if (!assessment) return res.status(404).json({ error: "Assessment not found" });
    res.json(assessment);
  } catch (error) {
    console.error("Error closing assessment:", error);
    res.status(500).json({ error: error.message });
  }
});

// ==========================
// SUBMISSION ROUTES
// ==========================

// Get all submissions
app.get("/api/submissions", async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate("assessmentId", "title type maxScore")
      .populate("studentId", "firstname lastname email")
      .sort({ createdAt: -1 });
    res.json(submissions);
  } catch (error) {
    console.error("Error fetching submissions:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get submissions by assessment ID
app.get("/api/submissions/assessment/:assessmentId", async (req, res) => {
  try {
    const submissions = await Submission.find({ assessmentId: req.params.assessmentId })
      .populate("studentId", "firstname lastname email")
      .sort({ submittedAt: -1 });
    res.json(submissions);
  } catch (error) {
    console.error("Error fetching assessment submissions:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get submissions by student ID
app.get("/api/submissions/student/:studentId", async (req, res) => {
  try {
    const submissions = await Submission.find({ studentId: req.params.studentId })
      .populate("assessmentId", "title type maxScore course deadline")
      .sort({ createdAt: -1 });
    res.json(submissions);
  } catch (error) {
    console.error("Error fetching student submissions:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get single submission
app.get("/api/submissions/:id", async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id)
      .populate("assessmentId")
      .populate("studentId", "firstname lastname email");
    if (!submission) return res.status(404).json({ error: "Submission not found" });
    res.json(submission);
  } catch (error) {
    console.error("Error fetching submission:", error);
    res.status(500).json({ error: error.message });
  }
});

// Create new submission (start assessment)
app.post("/api/submissions", async (req, res) => {
  try {
    const submission = await Submission.create(req.body);
    res.status(201).json(submission);
  } catch (error) {
    console.error("Error creating submission:", error);
    res.status(400).json({ error: error.message });
  }
});

// Submit answers and auto-grade
app.put("/api/submissions/:id/submit", async (req, res) => {
  try {
    const { answers, timeSpent } = req.body;
    const submission = await Submission.findById(req.params.id);
    if (!submission) return res.status(404).json({ error: "Submission not found" });

    const assessment = await Assessment.findById(submission.assessmentId);
    if (!assessment) return res.status(404).json({ error: "Assessment not found" });

    let totalScore = 0;
    const gradedAnswers = answers.map(answer => {
      const question = assessment.questions.find(q => 
        q._id.toString() === answer.questionId
      );
      
      if (!question) return answer;

      let isCorrect = false;
      let pointsEarned = 0;

      // Auto-grade based on question type
      if (question.questionType === "multiple_choice" || question.questionType === "true_false") {
        isCorrect = answer.answer === question.correctAnswer;
        pointsEarned = isCorrect ? question.points : 0;
      } else if (question.questionType === "short_answer") {
        // For short answer, do case-insensitive comparison
        isCorrect = answer.answer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
        pointsEarned = isCorrect ? question.points : 0;
      }
      // Essay questions require manual grading

      totalScore += pointsEarned;

      return {
        ...answer,
        isCorrect,
        pointsEarned,
        feedback: isCorrect ? "Correct!" : "Incorrect."
      };
    });

    const percentage = (totalScore / assessment.maxScore) * 100;

    submission.answers = gradedAnswers;
    submission.totalScore = totalScore;
    submission.percentage = Math.round(percentage * 100) / 100;
    submission.timeSpent = timeSpent;
    submission.submittedAt = new Date();
    submission.status = "graded";

    await submission.save();

    // Create assessment result
    await AssessmentResult.create({
      assessmentId: assessment._id,
      assessmentTitle: assessment.title,
      assessmentType: assessment.type,
      studentId: submission.studentId,
      studentName: submission.studentName,
      course: assessment.course,
      submissionId: submission._id,
      score: totalScore,
      maxScore: assessment.maxScore,
      percentage: submission.percentage,
      grade: calculateGrade(percentage),
      status: percentage >= assessment.passingScore ? "passed" : "failed",
      completedAt: new Date()
    });

    res.json(submission);
  } catch (error) {
    console.error("Error submitting assessment:", error);
    res.status(500).json({ error: error.message });
  }
});

// Manual grade submission (for essay questions)
app.put("/api/submissions/:id/grade", async (req, res) => {
  try {
    const { answers, gradedBy } = req.body;
    const submission = await Submission.findById(req.params.id);
    if (!submission) return res.status(404).json({ error: "Submission not found" });

    let totalScore = 0;
    answers.forEach(answer => {
      totalScore += answer.pointsEarned || 0;
    });

    submission.answers = answers;
    submission.totalScore = totalScore;
    submission.percentage = (totalScore / submission.maxPossibleScore) * 100;
    submission.status = "graded";
    submission.gradedBy = gradedBy;
    submission.gradedAt = new Date();

    await submission.save();
    await AssessmentResult.findOneAndUpdate(
      { submissionId: submission._id },
      {
        score: totalScore,
        percentage: submission.percentage,
        grade: calculateGrade(submission.percentage),
        status: submission.percentage >= 60 ? "passed" : "failed"
      }
    );

    res.json(submission);
  } catch (error) {
    console.error("Error grading submission:", error);
    res.status(500).json({ error: error.message });
  }
});

// Helper function to calculate grade
function calculateGrade(percentage) {
  if (percentage >= 90) return "A";
  if (percentage >= 80) return "B";
  if (percentage >= 70) return "C";
  if (percentage >= 60) return "D";
  return "F";
}

// ==========================
// ASSESSMENT RESULTS ROUTES
// ==========================

// Get all results
app.get("/api/results", async (req, res) => {
  try {
    const results = await AssessmentResult.find()
      .populate("studentId", "firstname lastname")
      .sort({ completedAt: -1 });
    res.json(results);
  } catch (error) {
    console.error("Error fetching results:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get results by student ID
app.get("/api/results/student/:studentId", async (req, res) => {
  try {
    const results = await AssessmentResult.find({ studentId: req.params.studentId })
      .sort({ completedAt: -1 });
    res.json(results);
  } catch (error) {
    console.error("Error fetching student results:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get results by assessment ID
app.get("/api/results/assessment/:assessmentId", async (req, res) => {
  try {
    const results = await AssessmentResult.find({ assessmentId: req.params.assessmentId })
      .populate("studentId", "firstname lastname email")
      .sort({ score: -1 });
    res.json(results);
  } catch (error) {
    console.error("Error fetching assessment results:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get statistics for an assessment
app.get("/api/assessments/:id/statistics", async (req, res) => {
  try {
    const results = await AssessmentResult.find({ assessmentId: req.params.id });
    const assessment = await Assessment.findById(req.params.id);
    
    if (!assessment) return res.status(404).json({ error: "Assessment not found" });

    const totalSubmissions = results.length;
    if (totalSubmissions === 0) {
      return res.json({
        totalSubmissions: 0,
        averageScore: 0,
        highestScore: 0,
        lowestScore: 0,
        passRate: 0,
        distribution: { A: 0, B: 0, C: 0, D: 0, F: 0 }
      });
    }

    const scores = results.map(r => r.score);
    const averageScore = scores.reduce((a, b) => a + b, 0) / totalSubmissions;
    const highestScore = Math.max(...scores);
    const lowestScore = Math.min(...scores);
    const passed = results.filter(r => r.status === "passed").length;
    const passRate = (passed / totalSubmissions) * 100;

    const distribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };
    results.forEach(r => {
      if (r.grade) distribution[r.grade]++;
    });

    res.json({
      totalSubmissions,
      averageScore: Math.round(averageScore * 100) / 100,
      highestScore,
      lowestScore,
      passRate: Math.round(passRate * 100) / 100,
      distribution
    });
  } catch (error) {
    console.error("Error fetching statistics:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, "127.0.0.1", () =>
  console.log(`Auth server running on :${PORT}`),
);