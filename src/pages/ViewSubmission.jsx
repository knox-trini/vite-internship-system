import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const gradeColors = {
  A: "bg-green-100 text-green-800 border-green-200",
  B: "bg-blue-100 text-blue-800 border-blue-200",
  C: "bg-yellow-100 text-yellow-800 border-yellow-200",
  D: "bg-orange-100 text-orange-800 border-orange-200",
  F: "bg-red-100 text-red-800 border-red-200",
};

export default function ViewSubmission() {
  const { submissionId } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSubmission();
  }, [submissionId]);

  const fetchSubmission = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/submissions/${submissionId}`);
      if (!res.ok) throw new Error("Submission not found");
      const data = await res.json();
      setSubmission(data);
      setAssessment(data.assessmentId);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching submission:", error);
      setError(error.message);
      setLoading(false);
    }
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
    if (percentage >= 60) return "D";
    return "F";
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return "bg-green-500";
    if (percentage >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const handleRetake = () => {
    if (assessment?._id) {
      if (window.confirm("Do you want to retake this assessment? Your previous submission will be kept.")) {
        navigate(`/assessments/take/${assessment._id}`);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-4xl mx-auto text-center py-12">
          <div className="animate-spin inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
          <p className="mt-4 text-slate-500">Loading submission...</p>
        </div>
      </div>
    );
  }

  if (error || !submission) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-4xl mx-auto text-center py-12">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Submission Not Found</h2>
          <p className="text-slate-500 mb-6">{error || "Unable to load submission details"}</p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate("/assessments")}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 font-medium"
            >
              Back to Assessments
            </button>
            <button
              onClick={() => navigate("/my-results")}
              className="bg-slate-200 text-slate-700 px-6 py-2 rounded-lg hover:bg-slate-300 font-medium"
            >
              My Results
            </button>
          </div>
        </div>
      </div>
    );
  }

  const percentage = submission.percentage || 0;
  const grade = getGrade(percentage);
  const passed = percentage >= (assessment?.passingScore || 60);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-lg p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <button
                onClick={() => navigate("/my-results")}
                className="text-indigo-600 hover:text-indigo-800 font-medium mb-2 flex items-center"
              >
                ← Back to My Results
              </button>
              <h2 className="text-2xl font-bold text-slate-900">{assessment?.title}</h2>
              <p className="text-slate-500 capitalize">{assessment?.type}</p>
            </div>
            <div className={`inline-block px-4 py-2 rounded-xl text-2xl font-bold ${gradeColors[grade]}`}>
              Grade {grade}
            </div>
          </div>

          {/* Score Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 text-center">
              <p className="text-sm text-indigo-600 mb-1">Total Score</p>
              <p className="text-3xl font-bold text-indigo-800">{submission.totalScore}</p>
              <p className="text-sm text-indigo-500">/ {submission.maxPossibleScore}</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
              <p className="text-sm text-blue-600 mb-1">Percentage</p>
              <p className="text-3xl font-bold text-blue-800">{percentage}%</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <p className="text-sm text-green-600 mb-1">Status</p>
              <p className={`text-xl font-bold ${passed ? "text-green-800" : "text-red-800"}`}>
                {passed ? "✅ PASSED" : "❌ FAILED"}
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
              <p className="text-sm text-purple-600 mb-1">Completed</p>
              <p className="text-sm font-bold text-purple-800">
                {submission.submittedAt ? new Date(submission.submittedAt).toLocaleDateString() : "N/A"}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Your Score</span>
              <span className="text-sm font-bold text-slate-900">{percentage}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${getProgressColor(percentage)}`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-slate-500 mt-2">
              Passing Score: {assessment?.passingScore || 60}%
            </p>
          </div>

          {/* Submission Details */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-slate-900 mb-4">Submission Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-500">Student</p>
                <p className="font-medium text-slate-900">{submission.studentName}</p>
              </div>
              <div>
                <p className="text-slate-500">Course</p>
                <p className="font-medium text-slate-900">{assessment?.course || "General"}</p>
              </div>
              <div>
                <p className="text-slate-500">Started At</p>
                <p className="font-medium text-slate-900">{new Date(submission.startedAt).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-500">Submitted At</p>
                <p className="font-medium text-slate-900">{submission.submittedAt ? new Date(submission.submittedAt).toLocaleString() : "N/A"}</p>
              </div>
              <div>
                <p className="text-slate-500">Time Spent</p>
                <p className="font-medium text-slate-900">{submission.timeSpent} minutes</p>
              </div>
              <div>
                <p className="text-slate-500">Attempt</p>
                <p className="font-medium text-slate-900">#{submission.attemptNumber}</p>
              </div>
            </div>
          </div>

          {/* Answers Review */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Question Review</h3>
            {submission.answers.map((answer, index) => {
              const question = assessment?.questions?.find(q => q._id === answer.questionId);
              if (!question) return null;

              return (
                <div
                  key={answer.questionId}
                  className={`border-2 rounded-xl p-6 ${
                    answer.isCorrect 
                      ? "border-green-200 bg-green-50" 
                      : "border-red-200 bg-red-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="font-bold text-slate-900">{index + 1}. {question.questionText}</p>
                      <p className="text-sm text-slate-600 mt-1">
                        Points: {answer.pointsEarned} / {question.points || 1}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      answer.isCorrect 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}>
                      {answer.isCorrect ? "✓ Correct" : "✗ Incorrect"}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Your Answer:</p>
                      <p className={`font-medium ${answer.isCorrect ? "text-green-700" : "text-red-700"}`}>
                        {answer.answer}
                      </p>
                    </div>
                    
                    {!answer.isCorrect && question.correctAnswer && (
                      <div>
                        <p className="text-sm text-slate-500 mb-1">Correct Answer:</p>
                        <p className="font-medium text-green-700">{question.correctAnswer}</p>
                      </div>
                    )}
                    
                    {answer.feedback && (
                      <div className="mt-3 p-3 bg-white/50 rounded-lg">
                        <p className="text-sm text-slate-600">
                          <span className="font-medium">Feedback:</span> {answer.feedback}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={handleRetake}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
            >
              🔄 Retake Assessment
            </button>
            <button
              onClick={() => navigate("/my-results")}
              className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium"
            >
              📊 View All Results
            </button>
            <button
              onClick={() => navigate("/assessments")}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
            >
              📝 Take New Assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
  };

  const getGradeColor = (percentage) => {
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 80) return "text-blue-600";
    if (percentage >= 70) return "text-yellow-600";
    if (percentage >= 60) return "text-orange-600";
    return "text-red-600";
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
    if (percentage >= 60) return "D";
    return "F";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-4xl mx-auto text-center py-12">
          <div className="animate-spin inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
          <p className="mt-4 text-slate-500">Loading submission...</p>
        </div>
      </div>
    );
  }

  if (error || !submission) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-4xl mx-auto text-center py-12">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Submission Not Found</h2>
          <p className="text-slate-500 mb-6">{error || "Unable to load submission details"}</p>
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

  const percentage = submission.percentage || 0;
  const grade = getGrade(percentage);
  const passed = percentage >= (assessment?.passingScore || 60);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">{assessment?.title}</h2>
            <p className="text-slate-500">Submission Results</p>
          </div>

          {/* Score Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 text-center">
              <p className="text-sm text-indigo-600 mb-1">Total Score</p>
              <p className="text-3xl font-bold text-indigo-800">{submission.totalScore}</p>
              <p className="text-sm text-indigo-500">/ {submission.maxPossibleScore}</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
              <p className="text-sm text-blue-600 mb-1">Percentage</p>
              <p className="text-3xl font-bold text-blue-800">{percentage}%</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <p className="text-sm text-green-600 mb-1">Grade</p>
              <p className={`text-3xl font-bold ${getGradeColor(percentage)}`}>{grade}</p>
            </div>
            <div className={`rounded-xl p-6 text-center ${passed ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}>
              <p className={`text-sm mb-1 ${passed ? "text-green-600" : "text-red-600"}`}>Status</p>
              <p className={`text-2xl font-bold ${passed ? "text-green-800" : "text-red-800"}`}>
                {passed ? "PASSED" : "FAILED"}
              </p>
            </div>
          </div>

          {/* Submission Details */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-slate-900 mb-4">Submission Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-500">Student</p>
                <p className="font-medium text-slate-900">{submission.studentName}</p>
              </div>
              <div>
                <p className="text-slate-500">Started At</p>
                <p className="font-medium text-slate-900">{new Date(submission.startedAt).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-500">Submitted At</p>
                <p className="font-medium text-slate-900">{submission.submittedAt ? new Date(submission.submittedAt).toLocaleString() : "N/A"}</p>
              </div>
              <div>
                <p className="text-slate-500">Time Spent</p>
                <p className="font-medium text-slate-900">{submission.timeSpent} minutes</p>
              </div>
            </div>
          </div>

          {/* Answers Review */}
          {assessment?.showCorrectAnswers !== false && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Answer Review</h3>
              {submission.answers.map((answer, index) => {
                const question = assessment.questions.find(q => q._id === answer.questionId);
                if (!question) return null;

                return (
                  <div
                    key={answer.questionId}
                    className={`border rounded-xl p-6 ${
                      answer.isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <p className="font-medium text-slate-900">{index + 1}. {question.questionText}</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        answer.isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}>
                        {answer.pointsEarned} / {question.points} pts
                      </span>
                    </div>
                    <div className="text-sm space-y-2">
                      <p className="text-slate-600">
                        <span className="font-medium">Your answer:</span>{" "}
                        <span className={answer.isCorrect ? "text-green-700" : "text-red-700"}>
                          {answer.answer}
                        </span>
                      </p>
                      {question.correctAnswer && (
                        <p className="text-slate-600">
                          <span className="font-medium">Correct answer:</span>{" "}
                          <span className="text-green-700">{question.correctAnswer}</span>
                        </p>
                      )}
                      {answer.feedback && (
                        <p className="text-slate-500 italic mt-2">{answer.feedback}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Back Button */}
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
