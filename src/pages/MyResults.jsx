import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const assessmentTypeIcons = {
  quiz: "🧠",
  homework: "📝",
  test: "📋",
  exam: "📚",
  assignment: "📑",
  project: "🚀",
};

const gradeColors = {
  A: "bg-green-100 text-green-800 border-green-200",
  B: "bg-blue-100 text-blue-800 border-blue-200",
  C: "bg-yellow-100 text-yellow-800 border-yellow-200",
  D: "bg-orange-100 text-orange-800 border-orange-200",
  F: "bg-red-100 text-red-800 border-red-200",
};

export default function MyResults() {
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [results, setResults] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [selectedResult, setSelectedResult] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [filter, setFilter] = useState("all");

  const handleLogin = (e) => {
    e.preventDefault();
    if (studentId && studentName) {
      setShowLogin(false);
      fetchStudentData();
    }
  };

  const fetchStudentData = async () => {
    setLoading(true);
    try {
      // Fetch results
      const resultsRes = await fetch(`http://localhost:3000/api/results/student/${studentId}`);
      const resultsData = await resultsRes.json();
      setResults(resultsData);

      // Fetch submissions with details
      const submissionsRes = await fetch(`http://localhost:3000/api/submissions/student/${studentId}`);
      const submissionsData = await submissionsRes.json();
      setSubmissions(submissionsData);
    } catch (error) {
      console.error("Error fetching student data:", error);
    } finally {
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

  const getSubmissionForResult = (result) => {
    return submissions.find(s => s._id === result.submissionId?._id || s.assessmentId?._id === result.assessmentId);
  };

  const filteredResults = results.filter((result) => {
    if (filter === "all") return true;
    if (filter === "passed") return result.status === "passed";
    if (filter === "failed") return result.status === "failed";
    return true;
  });

  const calculateStats = () => {
    if (results.length === 0) return null;
    const total = results.length;
    const passed = results.filter(r => r.status === "passed").length;
    const average = results.reduce((sum, r) => sum + r.percentage, 0) / total;
    const highest = Math.max(...results.map(r => r.percentage));
    const lowest = Math.min(...results.map(r => r.percentage));

    return { total, passed, failed: total - passed, average, highest, lowest };
  };

  const stats = calculateStats();

  const viewSubmissionDetail = (result) => {
    const submission = getSubmissionForResult(result);
    if (submission) {
      setSelectedResult({ ...result, submission });
      setShowDetail(true);
    }
  };

  const retakeAssessment = (assessmentId) => {
    if (window.confirm("Do you want to retake this assessment? Your previous submission will be kept.")) {
      navigate(`/assessments/take/${assessmentId}`);
    }
  };

  if (showLogin) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">📊</div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">My Results</h2>
              <p className="text-slate-500">View all your assessment results and track your progress</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Student ID</label>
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
                <label className="block text-sm font-medium text-slate-700 mb-2">Your Name</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
              >
                View My Results
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (showDetail && selectedResult) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <button
                  onClick={() => setShowDetail(false)}
                  className="text-indigo-600 hover:text-indigo-800 font-medium mb-2 flex items-center"
                >
                  ← Back to Results
                </button>
                <h2 className="text-2xl font-bold text-slate-900">{selectedResult.assessmentTitle}</h2>
                <p className="text-slate-500 capitalize">{selectedResult.assessmentType}</p>
              </div>
              <div className="text-right">
                <div className={`inline-block px-4 py-2 rounded-xl text-2xl font-bold ${gradeColors[getGrade(selectedResult.percentage)]}`}>
                  {getGrade(selectedResult.percentage)}
                </div>
              </div>
            </div>

            {/* Score Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 text-center">
                <p className="text-sm text-indigo-600 mb-1">Score</p>
                <p className="text-2xl font-bold text-indigo-800">{selectedResult.score}</p>
                <p className="text-xs text-indigo-500">/ {selectedResult.maxScore}</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                <p className="text-sm text-blue-600 mb-1">Percentage</p>
                <p className="text-2xl font-bold text-blue-800">{selectedResult.percentage}%</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                <p className="text-sm text-green-600 mb-1">Status</p>
                <p className={`text-xl font-bold ${selectedResult.status === "passed" ? "text-green-800" : "text-red-800"}`}>
                  {selectedResult.status === "passed" ? "✅ PASSED" : "❌ FAILED"}
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
                <p className="text-sm text-purple-600 mb-1">Completed</p>
                <p className="text-sm font-bold text-purple-800">
                  {new Date(selectedResult.completedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Answers Review */}
            {selectedResult.submission?.answers && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Question Review</h3>
                {selectedResult.submission.answers.map((answer, index) => (
                  <div
                    key={index}
                    className={`border-2 rounded-xl p-6 ${
                      answer.isCorrect 
                        ? "border-green-200 bg-green-50" 
                        : "border-red-200 bg-red-50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <p className="font-bold text-slate-900">
                          Question {index + 1}
                        </p>
                        <p className="text-sm text-slate-600 mt-1">
                          Points: {answer.pointsEarned} / {selectedResult.submission.assessmentId?.questions?.find(q => q._id === answer.questionId)?.points || 1}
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
                      
                      {!answer.isCorrect && (
                        <div>
                          <p className="text-sm text-slate-500 mb-1">Correct Answer:</p>
                          <p className="font-medium text-green-700">
                            {selectedResult.submission.assessmentId?.questions?.find(q => q._id === answer.questionId)?.correctAnswer || "N/A"}
                          </p>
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
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 flex justify-center space-x-4">
              <button
                onClick={() => retakeAssessment(selectedResult.assessmentId)}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
              >
                🔄 Retake Assessment
              </button>
              <button
                onClick={() => setShowDetail(false)}
                className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium"
              >
                Back to List
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-indigo-600 font-semibold">My Progress</p>
              <h1 className="mt-3 text-3xl font-bold text-slate-900">My Results</h1>
              <p className="mt-2 text-sm text-slate-500">
                View all your assessment results, track your progress, and retake assessments to improve
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-slate-600">Student: <strong>{studentName}</strong></span>
              <button
                onClick={() => {
                  setShowLogin(true);
                  setResults([]);
                  setSubmissions([]);
                }}
                className="text-sm text-slate-500 hover:text-slate-700"
              >
                Change Student
              </button>
            </div>
          </div>
        </div>

        {/* Statistics */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">Total Assessments</p>
              <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">Passed</p>
              <p className="text-2xl font-bold text-green-600">{stats.passed}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">Failed</p>
              <p className="text-2xl font-bold text-red-600">{stats.failed}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">Average Score</p>
              <p className="text-2xl font-bold text-indigo-600">{stats.average.toFixed(1)}%</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">Best Score</p>
              <p className="text-2xl font-bold text-purple-600">{stats.highest}%</p>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex space-x-2 mb-6 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          {["all", "passed", "failed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                filter === f ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
              <p className="mt-4 text-slate-500">Loading your results...</p>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No Results Yet</h3>
              <p className="text-slate-500 mb-6">You haven't completed any assessments yet.</p>
              <button
                onClick={() => navigate("/assessments")}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
              >
                Go to Assessments
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredResults.map((result) => {
                const grade = getGrade(result.percentage);
                const submission = getSubmissionForResult(result);

                return (
                  <div
                    key={result._id}
                    className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-2xl">{assessmentTypeIcons[result.assessmentType] || "📝"}</span>
                          <h3 className="text-lg font-bold text-slate-900">{result.assessmentTitle}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${gradeColors[grade]}`}>
                            Grade {grade}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            result.status === "passed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                          }`}>
                            {result.status === "passed" ? "✅ Passed" : "❌ Failed"}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                          <span>📚 {result.course || "General"}</span>
                          <span>📅 {new Date(result.completedAt).toLocaleDateString()}</span>
                          {submission?.timeSpent > 0 && (
                            <span>⏱️ {submission.timeSpent} min</span>
                          )}
                        </div>

                        {/* Score Bar */}
                        <div className="flex items-center space-x-4">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm text-slate-600">Score</span>
                              <span className="text-sm font-bold text-slate-900">
                                {result.score} / {result.maxScore} ({result.percentage}%)
                              </span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-3">
                              <div
                                className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(result.percentage)}`}
                                style={{ width: `${result.percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end space-y-2 ml-4">
                        <button
                          onClick={() => viewSubmissionDetail(result)}
                          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium text-sm"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => retakeAssessment(result.assessmentId)}
                          className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium text-sm"
                        >
                          Retake
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-2">📚 Take New Assessment</h3>
            <p className="text-indigo-100 mb-4">Browse available assessments and start learning</p>
            <button
              onClick={() => navigate("/assessments")}
              className="px-6 py-3 bg-white text-indigo-600 rounded-lg hover:bg-indigo-50 font-medium"
            >
              Browse Assessments
            </button>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-2">🎯 Improve Your Score</h3>
            <p className="text-green-100 mb-4">Retake assessments to practice and get better grades</p>
            <button
              onClick={() => setFilter("failed")}
              className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-green-50 font-medium"
            >
              View Failed Assessments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
