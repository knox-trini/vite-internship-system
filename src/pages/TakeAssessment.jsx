import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function TakeAssessment() {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    // In real app, get from auth context
    // For now, we'll fetch students and let user select
    fetchAssessment();
  }, [assessmentId]);

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && !submitted && assessment?.timeLimit > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 60000); // Update every minute

      return () => clearInterval(timer);
    }
  }, [timeLeft, submitted, assessment]);

  const fetchAssessment = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/assessments/${assessmentId}`);
      if (!res.ok) throw new Error("Assessment not found");
      const data = await res.json();
      setAssessment(data);
      
      // Set timer if time limit exists
      if (data.timeLimit > 0) {
        setTimeLeft(data.timeLimit);
      }
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching assessment:", error);
      setError(error.message);
      setLoading(false);
    }
  };

  const startAssessment = async () => {
    if (!studentId || !studentName) {
      alert("Please enter your student information");
      return;
    }

    try {
      // Check for existing submission
      const submissionsRes = await fetch(`http://localhost:3000/api/submissions/student/${studentId}`);
      const submissions = await submissionsRes.json();
      
      const existingSubmission = submissions.find(
        s => s.assessmentId._id === assessmentId && s.status !== "graded"
      );

      if (existingSubmission && !assessment.allowMultipleAttempts) {
        alert("You have already taken this assessment.");
        return;
      }

      // Create new submission
      const res = await fetch("http://localhost:3000/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assessmentId,
          studentId,
          studentName,
          maxPossibleScore: assessment.maxScore,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setSubmission(data);
        setStartTime(Date.now());
      }
    } catch (error) {
      console.error("Error starting assessment:", error);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      // Format answers
      const formattedAnswers = Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer,
      }));

      // Calculate time spent
      const timeSpent = startTime ? Math.round((Date.now() - startTime) / 60000) : 0;

      const res = await fetch(`http://localhost:3000/api/submissions/${submission._id}/submit`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: formattedAnswers,
          timeSpent,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setResult(data);
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Error submitting assessment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours > 0 ? `${hours}h ` : ""}${mins}m`;
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case "A": return "text-green-600";
      case "B": return "text-blue-600";
      case "C": return "text-yellow-600";
      case "D": return "text-orange-600";
      default: return "text-red-600";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-4xl mx-auto text-center py-12">
          <div className="animate-spin inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
          <p className="mt-4 text-slate-500">Loading assessment...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-4xl mx-auto text-center py-12">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Assessment Not Found</h2>
          <p className="text-slate-500 mb-6">{error}</p>
          <button
            onClick={() => navigate("/assessments")}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 font-medium"
          >
            Back to Assessments
          </button>
        </div>
      </div>
    );
  }

  if (submitted && result) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Assessment Completed!</h2>
              <p className="text-slate-500">Here are your results</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 text-center">
                <p className="text-sm text-indigo-600 mb-1">Total Score</p>
                <p className="text-3xl font-bold text-indigo-800">{result.totalScore}</p>
                <p className="text-sm text-indigo-500">/ {assessment.maxScore}</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
                <p className="text-sm text-blue-600 mb-1">Percentage</p>
                <p className="text-3xl font-bold text-blue-800">{result.percentage}%</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <p className="text-sm text-green-600 mb-1">Grade</p>
                <p className={`text-3xl font-bold ${getGradeColor(result.percentage >= 90 ? "A" : result.percentage >= 80 ? "B" : result.percentage >= 70 ? "C" : result.percentage >= 60 ? "D" : "F")}`}>
                  {result.percentage >= 90 ? "A" : result.percentage >= 80 ? "B" : result.percentage >= 70 ? "C" : result.percentage >= 60 ? "D" : "F"}
                </p>
              </div>
              <div className={`rounded-xl p-6 text-center ${result.percentage >= assessment.passingScore ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}>
                <p className={`text-sm mb-1 ${result.percentage >= assessment.passingScore ? "text-green-600" : "text-red-600"}`}>Status</p>
                <p className={`text-2xl font-bold ${result.percentage >= assessment.passingScore ? "text-green-800" : "text-red-800"}`}>
                  {result.percentage >= assessment.passingScore ? "PASSED" : "FAILED"}
                </p>
              </div>
            </div>

            {assessment.showCorrectAnswers && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Review Your Answers</h3>
                {result.answers.map((answer, index) => {
                  const question = assessment.questions.find(q => q._id === answer.questionId);
                  if (!question) return null;
                  
                  return (
                    <div key={answer.questionId} className={`border rounded-xl p-6 ${answer.isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
                      <div className="flex items-start justify-between mb-3">
                        <p className="font-medium text-slate-900">{index + 1}. {question.questionText}</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${answer.isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                          {answer.pointsEarned} / {question.points} pts
                        </span>
                      </div>
                      <div className="text-sm">
                        <p className="text-slate-600">
                          <span className="font-medium">Your answer:</span> {answer.answer}
                        </p>
                        {question.correctAnswer && (
                          <p className={`mt-1 ${answer.isCorrect ? "text-green-700" : "text-red-700"}`}>
                            <span className="font-medium">Correct answer:</span> {question.correctAnswer}
                          </p>
                        )}
                        {answer.feedback && (
                          <p className="mt-2 text-slate-500 italic">{answer.feedback}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-8 text-center">
              <button
                onClick={() => navigate("/assessments")}
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-medium"
              >
                Back to Assessments
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">{assessment.title}</h2>
              <p className="text-slate-500">{assessment.description}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 mb-6">
              <h3 className="font-bold text-slate-900 mb-4">Assessment Details</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-500">Type</p>
                  <p className="font-medium text-slate-900 capitalize">{assessment.type}</p>
                </div>
                <div>
                  <p className="text-slate-500">Course</p>
                  <p className="font-medium text-slate-900">{assessment.course || "N/A"}</p>
                </div>
                <div>
                  <p className="text-slate-500">Questions</p>
                  <p className="font-medium text-slate-900">{assessment.questions?.length || 0}</p>
                </div>
                <div>
                  <p className="text-slate-500">Max Score</p>
                  <p className="font-medium text-slate-900">{assessment.maxScore} points</p>
                </div>
                <div>
                  <p className="text-slate-500">Passing Score</p>
                  <p className="font-medium text-slate-900">{assessment.passingScore}%</p>
                </div>
                <div>
                  <p className="text-slate-500">Time Limit</p>
                  <p className="font-medium text-slate-900">{assessment.timeLimit > 0 ? `${assessment.timeLimit} minutes` : "No limit"}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-slate-900">Enter Your Information</h3>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Student ID *</label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter your student ID"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Your Name *</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <button
              onClick={startAssessment}
              disabled={!studentId || !studentName}
              className="w-full mt-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              Start Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = assessment.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / assessment.questions.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{assessment.title}</h2>
              <p className="text-sm text-slate-500">Question {currentQuestionIndex + 1} of {assessment.questions.length}</p>
            </div>
            {assessment.timeLimit > 0 && (
              <div className={`px-4 py-2 rounded-lg font-medium ${timeLeft < 5 ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"}`}>
                ⏱️ {formatTime(timeLeft)} left
              </div>
            )}
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium mb-4">
              {currentQuestion.points} point{currentQuestion.points > 1 ? 's' : ''}
            </span>
            <h3 className="text-xl font-medium text-slate-900">{currentQuestion.questionText}</h3>
          </div>

          <div className="space-y-3">
            {currentQuestion.questionType === "multiple_choice" && currentQuestion.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  answers[currentQuestion._id] === option
                    ? "border-indigo-500 bg-indigo-50"
                    : "border-slate-200 hover:border-indigo-300"
                }`}
              >
                <input
                  type="radio"
                  name={currentQuestion._id}
                  value={option}
                  checked={answers[currentQuestion._id] === option}
                  onChange={() => handleAnswerChange(currentQuestion._id, option)}
                  className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                />
                <span className="ml-3 text-slate-700">{option}</span>
              </label>
            ))}

            {currentQuestion.questionType === "true_false" && (
              <div className="flex space-x-4">
                {["true", "false"].map((option) => (
                  <label
                    key={option}
                    className={`flex-1 flex items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      answers[currentQuestion._id] === option
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-slate-200 hover:border-indigo-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name={currentQuestion._id}
                      value={option}
                      checked={answers[currentQuestion._id] === option}
                      onChange={() => handleAnswerChange(currentQuestion._id, option)}
                      className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                    />
                    <span className="ml-3 text-slate-700 capitalize">{option}</span>
                  </label>
                ))}
              </div>
            )}

            {(currentQuestion.questionType === "short_answer" || currentQuestion.questionType === "essay") && (
              <textarea
                value={answers[currentQuestion._id] || ""}
                onChange={(e) => handleAnswerChange(currentQuestion._id, e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows={currentQuestion.questionType === "essay" ? 6 : 3}
                placeholder={currentQuestion.questionType === "essay" ? "Write your essay answer here..." : "Enter your answer..."}
              />
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          <div className="flex space-x-2">
            {assessment.questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestionIndex(index)}
                className={`w-10 h-10 rounded-lg font-medium ${
                  index === currentQuestionIndex
                    ? "bg-indigo-600 text-white"
                    : answers[assessment.questions[index]._id]
                    ? "bg-green-100 text-green-800"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {currentQuestionIndex < assessment.questions.length - 1 ? (
            <button
              onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to submit? You cannot change your answers after submission.")) {
                  handleSubmit();
                }
              }}
              disabled={isSubmitting}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Submit Assessment"}
            </button>
          )}
        </div>

        {/* Summary */}
        <div className="mt-6 bg-white rounded-xl p-4 text-center">
          <p className="text-sm text-slate-500">
            Answered: {Object.keys(answers).length} / {assessment.questions.length} questions
          </p>
        </div>
      </div>
    </div>
  );
}
