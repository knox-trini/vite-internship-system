import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const assessmentTypes = [
  { id: "quiz", name: "Quiz", icon: "🧠", color: "bg-purple-100 text-purple-800" },
  { id: "homework", name: "Homework", icon: "📝", color: "bg-blue-100 text-blue-800" },
  { id: "test", name: "Test", icon: "📋", color: "bg-orange-100 text-orange-800" },
  { id: "exam", name: "Exam", icon: "📚", color: "bg-red-100 text-red-800" },
  { id: "assignment", name: "Assignment", icon: "📑", color: "bg-green-100 text-green-800" },
  { id: "project", name: "Project", icon: "🚀", color: "bg-indigo-100 text-indigo-800" },
];

export default function AssessmentList() {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState([]);
  const [myResults, setMyResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [studentId, setStudentId] = useState("");
  const [showStudentInput, setShowStudentInput] = useState(true);

  useEffect(() => {
    fetchAssessments();
  }, []);

  const fetchAssessments = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/assessments");
      const data = await res.json();
      setAssessments(data.filter(a => a.status === "published"));
    } catch (error) {
      console.error("Error fetching assessments:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyResults = async () => {
    if (!studentId) return;
    try {
      const res = await fetch(`http://localhost:3000/api/results/student/${studentId}`);
      const data = await res.json();
      setMyResults(data);
    } catch (error) {
      console.error("Error fetching results:", error);
    }
  };

  const handleStudentSubmit = (e) => {
    e.preventDefault();
    if (studentId) {
      setShowStudentInput(false);
      fetchMyResults();
    }
  };

  const getDaysUntil = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isOverdue = (deadline) => {
    return getDaysUntil(deadline) < 0;
  };

  const hasCompleted = (assessmentId) => {
    return myResults.some(r => r.assessmentId === assessmentId);
  };

  const getAssessmentResult = (assessmentId) => {
    return myResults.find(r => r.assessmentId === assessmentId);
  };

  const filteredAssessments = assessments.filter((a) => {
    if (filter === "all") return true;
    if (filter === "pending") return !hasCompleted(a._id) && !isOverdue(a.deadline);
    if (filter === "completed") return hasCompleted(a._id);
    if (filter === "overdue") return isOverdue(a.deadline) && !hasCompleted(a._id);
    return true;
  });

  if (showStudentInput) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎓</div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Student Portal</h2>
              <p className="text-slate-500">Enter your student ID to view and take assessments</p>
            </div>
            <form onSubmit={handleStudentSubmit} className="space-y-4">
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
              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-indigo-600 font-semibold">Assessments</p>
              <h1 className="mt-3 text-3xl font-bold text-slate-900">Available Assessments</h1>
              <p className="mt-2 text-sm text-slate-500">
                View and take your assigned assessments
              </p>
            </div>
            <button
              onClick={() => setShowStudentInput(true)}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              Change Student ID
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-sm text-slate-500 mb-1">Total</p>
            <p className="text-2xl font-bold text-slate-900">{assessments.length}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-sm text-slate-500 mb-1">Pending</p>
            <p className="text-2xl font-bold text-orange-600">
              {assessments.filter(a => !hasCompleted(a._id) && !isOverdue(a.deadline)).length}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-sm text-slate-500 mb-1">Completed</p>
            <p className="text-2xl font-bold text-green-600">{myResults.length}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-sm text-slate-500 mb-1">Overdue</p>
            <p className="text-2xl font-bold text-red-600">
              {assessments.filter(a => isOverdue(a.deadline) && !hasCompleted(a._id)).length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex space-x-2 mb-6 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          {["all", "pending", "completed", "overdue"].map((f) => (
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

        {/* Assessment List */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          {loading ? (
            <div className="text-center py-12 text-slate-500">Loading assessments...</div>
          ) : filteredAssessments.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📚</div>
              <p className="text-slate-500">No assessments found.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAssessments.map((assessment) => {
                const daysLeft = getDaysUntil(assessment.deadline);
                const overdue = isOverdue(assessment.deadline);
                const completed = hasCompleted(assessment._id);
                const result = getAssessmentResult(assessment._id);
                const typeInfo = assessmentTypes.find(t => t.id === assessment.type) || assessmentTypes[0];

                return (
                  <div
                    key={assessment._id}
                    className={`border rounded-xl p-6 transition-all hover:shadow-md ${
                      completed
                        ? "border-green-200 bg-green-50"
                        : overdue
                        ? "border-red-200 bg-red-50"
                        : daysLeft <= 3
                        ? "border-orange-200 bg-orange-50"
                        : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-2xl">{typeInfo.icon}</span>
                          <h3 className="text-lg font-bold text-slate-900">{assessment.title}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeInfo.color}`}>
                            {typeInfo.name}
                          </span>
                          {completed && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              Completed
                            </span>
                          )}
                          {overdue && !completed && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                              Overdue
                            </span>
                          )}
                        </div>
                        <p className="text-slate-600 mb-3">{assessment.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-slate-500">
                          {assessment.course && <span>📚 {assessment.course}</span>}
                          <span>📝 {assessment.questions?.length || 0} questions</span>
                          <span>🏆 Max Score: {assessment.maxScore}</span>
                          <span>✅ Pass: {assessment.passingScore}%</span>
                          {assessment.timeLimit > 0 && <span>⏱️ {assessment.timeLimit} min</span>}
                        </div>
                        <div className="flex items-center space-x-4 text-sm mt-2">
                          <span className={overdue ? "text-red-600 font-medium" : daysLeft <= 3 ? "text-orange-600 font-medium" : "text-slate-500"}>
                            📅 Due: {new Date(assessment.deadline).toLocaleDateString()}
                            {overdue
                              ? ` (Overdue by ${Math.abs(daysLeft)} days)`
                              : daysLeft <= 3
                              ? ` (${daysLeft} days left)`
                              : ""}
                          </span>
                        </div>
                        {completed && result && (
                          <div className="mt-3 flex items-center space-x-4">
                            <span className="text-sm">
                              Score: <span className="font-bold text-indigo-600">{result.score} / {result.maxScore}</span>
                            </span>
                            <span className="text-sm">
                              Percentage: <span className="font-bold text-indigo-600">{result.percentage}%</span>
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              result.status === "passed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                            }`}>
                              {result.status === "passed" ? "PASSED" : "FAILED"}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        {!completed && !overdue && (
                          <button
                            onClick={() => navigate(`/assessments/take/${assessment._id}`)}
                            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
                          >
                            Start Assessment
                          </button>
                        )}
                        {completed && (
                          <button
                            onClick={() => navigate(`/assessments/results/${result?.submissionId}`)}
                            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                          >
                            View Results
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* My Results */}
        {myResults.length > 0 && (
          <div className="mt-8 bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">My Recent Results</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-600">Assessment</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-600">Type</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-600">Score</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-600">Percentage</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-600">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-600">Completed</th>
                  </tr>
                </thead>
                <tbody>
                  {myResults.slice(0, 5).map((result) => (
                    <tr key={result._id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4 font-medium text-slate-900">{result.assessmentTitle}</td>
                      <td className="py-3 px-4 text-slate-600 capitalize">{result.assessmentType}</td>
                      <td className="py-3 px-4 text-slate-600">{result.score} / {result.maxScore}</td>
                      <td className="py-3 px-4 text-slate-600">{result.percentage}%</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          result.status === "passed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}>
                          {result.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500 text-sm">
                        {new Date(result.completedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
