# Assessment/Quiz System Documentation

## Overview
A complete assessment system has been integrated into the Internship Management System that allows:
- **Instructors** to create quizzes, tests, homework, exams, assignments, and projects with configurable max scores
- **Students** to take assessments and receive immediate grading
- **Auto-grading** for multiple choice, true/false, and short answer questions
- **Manual grading** support for essay questions
- **Detailed statistics** and results tracking

## Features

### For Instructors (Assessment Creator)
1. **Create Assessments**
   - Set title, description, type (quiz, test, homework, exam, assignment, project)
   - Configure max score and passing score percentage
   - Set time limits and deadlines
   - Assign to specific students

2. **Question Types**
   - Multiple Choice (with options)
   - True/False
   - Short Answer
   - Essay (manual grading)
   - Set points per question

3. **Manage Assessments**
   - Draft → Published → Closed workflow
   - View all assessments
   - Edit and delete assessments
   - View detailed statistics:
     - Average score
     - Highest/lowest scores
     - Pass rate
     - Grade distribution (A, B, C, D, F)

4. **View Results**
   - See all student submissions
   - Individual scores and percentages
   - Pass/fail status
   - Grade breakdown

### For Students (Assessment Portal)
1. **Take Assessments**
   - Enter student ID and name
   - View assigned assessments
   - Timer for timed assessments
   - Navigate between questions
   - Progress tracking
   - Submit when complete

2. **View Results**
   - Immediate score display after submission
   - Percentage and grade
   - Pass/fail status
   - Review correct answers (if enabled)
   - See which answers were correct/incorrect

3. **Track Progress**
   - View all completed assessments
   - See pending and overdue assessments
   - Overall performance statistics

## Database Models

### Assessment Model
```javascript
{
  title: String,
  description: String,
  type: enum["quiz", "homework", "test", "exam", "assignment", "project"],
  course: String,
  deadline: Date,
  maxScore: Number,           // Maximum possible score
  passingScore: Number,       // Minimum % to pass (default: 60)
  timeLimit: Number,           // In minutes (0 = no limit)
  questions: [{
    questionText: String,
    questionType: enum["multiple_choice", "true_false", "short_answer", "essay"],
    options: [String],
    correctAnswer: String,
    points: Number             // Points for this question
  }],
  createdBy: String,
  assignedTo: [Student IDs],
  status: enum["draft", "published", "closed"],
  allowMultipleAttempts: Boolean,
  showCorrectAnswers: Boolean
}
```

### Submission Model
```javascript
{
  assessmentId: Assessment reference,
  studentId: Student reference,
  studentName: String,
  answers: [{
    questionId: ID,
    answer: String,
    isCorrect: Boolean,
    pointsEarned: Number,
    feedback: String
  }],
  totalScore: Number,
  maxPossibleScore: Number,
  percentage: Number,
  status: enum["in_progress", "submitted", "graded", "late"],
  timeSpent: Number,           // In minutes
  startedAt: Date,
  submittedAt: Date,
  attemptNumber: Number
}
```

### AssessmentResult Model
```javascript
{
  assessmentId: Assessment reference,
  assessmentTitle: String,
  assessmentType: String,
  studentId: Student reference,
  studentName: String,
  course: String,
  submissionId: Submission reference,
  score: Number,
  maxScore: Number,
  percentage: Number,
  grade: String,              // A, B, C, D, F
  status: enum["passed", "failed", "pending"],
  completedAt: Date
}
```

## API Routes

### Assessments
- `GET /api/assessments` - Get all assessments
- `GET /api/assessments/:id` - Get single assessment
- `GET /api/assessments/student/:studentId` - Get assessments for a student
- `POST /api/assessments` - Create new assessment
- `PUT /api/assessments/:id` - Update assessment
- `DELETE /api/assessments/:id` - Delete assessment
- `PUT /api/assessments/:id/publish` - Publish assessment
- `PUT /api/assessments/:id/close` - Close assessment
- `GET /api/assessments/:id/statistics` - Get assessment statistics

### Submissions
- `GET /api/submissions` - Get all submissions
- `GET /api/submissions/:id` - Get single submission
- `GET /api/submissions/assessment/:assessmentId` - Get submissions for assessment
- `GET /api/submissions/student/:studentId` - Get submissions for student
- `POST /api/submissions` - Create new submission (start assessment)
- `PUT /api/submissions/:id/submit` - Submit answers and auto-grade
- `PUT /api/submissions/:id/grade` - Manual grade submission

### Results
- `GET /api/results` - Get all results
- `GET /api/results/student/:studentId` - Get results for student
- `GET /api/results/assessment/:assessmentId` - Get results for assessment

## Frontend Pages

1. **AssessmentList** (`/assessments`)
   - Student portal to view and take assessments
   - Shows pending, completed, and overdue assessments
   - Quick stats overview

2. **AssessmentCreator** (`/assessments/create`)
   - Instructor interface to create assessments
   - Add/edit questions
   - Assign to students
   - View results and statistics

3. **TakeAssessment** (`/assessments/take/:id`)
   - Student takes assessment
   - Question navigation
   - Timer display
   - Submit and view results

4. **ViewSubmission** (`/assessments/results/:submissionId`)
   - Detailed submission results
   - Answer review
   - Score breakdown

## Navigation
Added to Sidebar:
- Assessments → `/assessments`
- Create Assessment → `/assessments/create`

Added to TaskPage:
- Quick link to assessment system

## Auto-Grading Logic

### Multiple Choice & True/False
- Exact match with correctAnswer
- Points awarded if correct, 0 if incorrect

### Short Answer
- Case-insensitive comparison
- Trim whitespace
- Points awarded if matches

### Essay
- No auto-grading
- Instructor must manually grade via API

## Grade Calculation
```
Percentage = (totalScore / maxScore) * 100

Grade Scale:
- A: 90-100%
- B: 80-89%
- C: 70-79%
- D: 60-69%
- F: Below 60%

Pass/Fail:
- Pass: percentage >= passingScore
- Fail: percentage < passingScore
```

## User Roles & Permissions

The User model has been updated with:
- `role`: enum["student", "instructor", "admin"]
- `permissions`: Array of specific permissions
- Helper methods: `hasPermission()`, `isInstructor()`

## How to Use

### For Instructors:
1. Go to "Create Assessment" in the sidebar
2. Fill in assessment details (title, type, max score, deadline)
3. Add questions with correct answers and point values
4. Assign to students
5. Publish the assessment
6. View results and statistics after students complete

### For Students:
1. Go to "Assessments" in the sidebar
2. Enter your student ID
3. View available assessments
4. Click "Start Assessment"
5. Answer questions and submit
6. View results immediately (if auto-graded)

## Future Enhancements
- Email notifications for new assessments
- PDF export of results
- Bulk import of questions
- Question banks
- Proctoring features
- Peer review for essay questions
- Time extension requests
