import React, { useState, useEffect } from "react";

const questionTypes = [
  { id: "multiple_choice", name: "Multiple Choice", icon: "🔘" },
  { id: "true_false", name: "True/False", icon: "✅" },
  { id: "short_answer", name: "Short Answer", icon: "📝" },
  { id: "essay", name: "Essay", icon: "📄" },
];

const assessmentTypes = [
  { id: "quiz", name: "Quiz", icon: "🧠" },
  { id: "homework", name: "Homework", icon: "📝" },
  { id: "test", name: "Test", icon: "📋" },
  { id: "exam", name: "Exam", icon: "📚" },
  { id: "assignment", name: "Assignment", icon: "📑" },
  { id: "project", name: "Project", icon: "🚀" },
];

export default function AssessmentCreator() {
  const [activeTab, setActiveTab] = useState("create");
  const [assessments, setAssessments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [assessmentResults, setAssessmentResults] = useState([]);
  const [statistics, setStatistics] = useState(null);

  const [newAssessment, setNewAssessment] = useState({
    title: "",
    description: "",
    type: "quiz",
    course: "",
    deadline: "",
    maxScore: 100,
    passingScore: 60,
    timeLimit: 0,
    allowMultipleAttempts: false,
    showCorrectAnswers: true,
    questions: [],
    assignedTo: [],
  });

  const [currentQuestion, setCurrentQuestion] = useState({
    questionText: "",
    questionType: "multiple_choice",
    options: ["", ""],
    correctAnswer: "",
    points: 1,
  });

  useEffect(() => {
    fetchAssessments();
    fetchStudents();
  }, []);

  const fetchAssessments = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/assessments");
      const data = await res.json();
      setAssessments(data);
    } catch (error) {
      console.error("Error fetching assessments:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/students");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const fetchAssessmentResults = async (assessmentId) => {
    try {
      const res = await fetch(`http://localhost:3000/api/results/assessment/${assessmentId}`);
      const data = await res.json();
      setAssessmentResults(data);
      
      const statsRes = await fetch(`http://localhost:3000/api/assessments/${assessmentId}/statistics`);
      const statsData = await statsRes.json();
      setStatistics(statsData);
      
      setShowResults(true);
    } catch (error) {
      console.error("Error fetching results:", error);
    }
  };

  const handleCreateAssessment = async () => {
    try {
      const assessmentData = {
        ...newAssessment,
        createdBy: "Instructor", // In real app, get from auth
        status: "draft",
      };

      const res = await fetch("http://localhost:3000/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(assessmentData),
      });

      if (res.ok) {
        const assessment = await res.json();
        setAssessments([...assessments, assessment]);
        resetForm();
        setActiveTab("list");
      }
    } catch (error) {
      console.error("Error creating assessment:", error);
    }
  };

  const handlePublishAssessment = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/assessments/${id}/publish`, {
        method: "PUT",
      });
      if (res.ok) {
        fetchAssessments();
      }
    } catch (error) {
      console.error("Error publishing assessment:", error);
    }
  };

  const handleDeleteAssessment = async (id) => {
    if (!window.confirm("Are you sure you want to delete this assessment?")) return;
    try {
      const res = await fetch(`http://localhost:3000/api/assessments/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setAssessments(assessments.filter((a) => a._id !== id));
      }
    } catch (error) {
      console.error("Error deleting assessment:", error);
    }
  };

  const addQuestion = () => {
    if (!currentQuestion.questionText) return;

    const question = {
      ...currentQuestion,
      _id: Date.now().toString(),
    };

    setNewAssessment({
      ...newAssessment,
      questions: [...newAssessment.questions, question],
    });

    setCurrentQuestion({
      questionText: "",
      questionType: "multiple_choice",
      options: ["", ""],
      correctAnswer: "",
      points: 1,
    });
  };

  const removeQuestion = (index) => {
    const updatedQuestions = newAssessment.questions.filter((_, i) => i !== index);
    setNewAssessment({ ...newAssessment, questions: updatedQuestions });
  };

  const addOption = () => {
    setCurrentQuestion({
      ...currentQuestion,
      options: [...currentQuestion.options, ""],
    });
  };

  const updateOption = (index, value) => {
    const updatedOptions = [...currentQuestion.options];
    updatedOptions[index] = value;
    setCurrentQuestion({ ...currentQuestion, options: updatedOptions });
  };

  const removeOption = (index) => {
    const updatedOptions = currentQuestion.options.filter((_, i) => i !== index);
    setCurrentQuestion({ ...currentQuestion, options: updatedOptions });
  };

  const toggleStudentAssignment = (studentId) => {
    const updatedAssignedTo = newAssessment.assignedTo.includes(studentId)
      ? newAssessment.assignedTo.filter((id) => id !== studentId)
      : [...newAssessment.assignedTo, studentId];
    setNewAssessment({ ...newAssessment, assignedTo: updatedAssignedTo });
  };

  const calculateTotalPoints = () => {
    return newAssessment.questions.reduce((sum, q) => sum + (q.points || 1), 0);
  };

  const resetForm = () => {
    setNewAssessment({
      title: "",
      description: "",
      type: "quiz",
      course: "",
      deadline: "",
      maxScore: 100,
      passingScore: 60,
      timeLimit: 0,
      allowMultipleAttempts: false,
      showCorrectAnswers: true,
      questions: [],
      assignedTo: [],
    });
    setCurrentQuestion({
      questionText: "",
      questionType: "multiple_choice",
      options: ["", ""],
      correctAnswer: "",
      points: 1,
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "published": return "bg-green-100 text-green-800";
      case "draft": return "bg-yellow-100 text-yellow-800";
      case "closed": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-indigo-600 font-semibold">Assessments</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">Assessment Creator</h1>
          <p className="mt-2 text-sm text-slate-500">
            Create quizzes, tests, homework, and exams. Set max scores and assign to students.
          </p>
        </div>

        <div className="flex space-x-1 mb-6 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button
            onClick={() => { setActiveTab("list"); setShowResults(false); }}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "list" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            My Assessments
          </button>
          <button
            onClick={() => { setActiveTab("create"); setShowResults(false); }}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "create" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Create New
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          {activeTab === "list" && !showResults && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">All Assessments</h2>
                <button
                  onClick={() => setActiveTab("create")}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium"
                >
                  + Create New Assessment
                </button>
              </div>

              {loading ? (
                <div className="text-center py-12 text-slate-500">Loading assessments...</div>
              ) : assessments.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-slate-500 mb-4">No assessments created yet.</p>
                  <button
                    onClick={() => setActiveTab("create")}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium"
                  >
                    Create Your First Assessment
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {assessments.map((assessment) => (
                    <div key={assessment._id} className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-bold text-slate-900">{assessment.title}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(assessment.status)}`}>
                              {assessment.status}
                            </span>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {assessmentTypes.find(t => t.id === assessment.type)?.name || assessment.type}
                            </span>
                          </div>
                          <p className="text-slate-600 mb-3">{assessment.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            {assessment.course && <span>📚 {assessment.course}</span>}
                            <span>📅 Due: {new Date(assessment.deadline).toLocaleDateString()}</span>
                            <span>📝 {assessment.questions?.length || 0} questions</span>
                            <span>🏆 Max Score: {assessment.maxScore}</span>
                            <span>✅ Pass: {assessment.passingScore}%</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {assessment.status === "draft" && (
                            <button
                              onClick={() => handlePublishAssessment(assessment._id)}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                            >
                              Publish
                            </button>
                          )}
                          <button
                            onClick={() => fetchAssessmentResults(assessment._id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                          >
                            Results
                          </button>
                          <button
                            onClick={() => handleDeleteAssessment(assessment._id)}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {showResults && selectedAssessment && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Results: {selectedAssessment.title}</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    {assessmentResults.length} submissions • Max Score: {selectedAssessment.maxScore}
                  </p>
                </div>
                <button
                  onClick={() => setShowResults(false)}
                  className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium"
                >
                  Back to List
                </button>
              </div>

              {statistics && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-sm text-blue-600 mb-1">Average Score</p>
                    <p className="text-2xl font-bold text-blue-800">{statistics.averageScore}</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <p className="text-sm text-green-600 mb-1">Highest Score</p>
                    <p className="text-2xl font-bold text-green-800">{statistics.highestScore}</p>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                    <p className="text-sm text-orange-600 mb-1">Lowest Score</p>
                    <p className="text-2xl font-bold text-orange-800">{statistics.lowestScore}</p>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                    <p className="text-sm text-purple-600 mb-1">Pass Rate</p>
                    <p className="text-2xl font-bold text-purple-800">{statistics.passRate}%</p>
                  </div>
                </div>
              )}

              {assessmentResults.length === 0 ? (
                <div className="text-center py-12 text-slate-500">No submissions yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Student</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Score</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Percentage</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Grade</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Submitted</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assessmentResults.map((result) => (
                        <tr key={result._id} className="border-b border-slate-100">
                          <td className="py-3 px-4 font-medium text-slate-900">{result.studentName}</td>
                          <td className="py-3 px-4 text-slate-600">{result.score} / {result.maxScore}</td>
                          <td className="py-3 px-4 text-slate-600">{result.percentage}%</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              result.grade === "A" ? "bg-green-100 text-green-800" :
                              result.grade === "B" ? "bg-blue-100 text-blue-800" :
                              result.grade === "C" ? "bg-yellow-100 text-yellow-800" :
                              result.grade === "D" ? "bg-orange-100 text-orange-800" :
                              "bg-red-100 text-red-800"
                            }`}>
                              {result.grade}
                            </span>
                          </td>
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
              )}
            </div>
          )}

          {activeTab === "create" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">Create New Assessment</h2>
              
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Basic Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-2">Assessment Title *</label>
                      <input
                        type="text"
                        value={newAssessment.title}
                        onChange={(e) => setNewAssessment({ ...newAssessment, title: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="e.g., JavaScript Fundamentals Quiz"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Type *</label>
                      <select
                        value={newAssessment.type}
                        onChange={(e) => setNewAssessment({ ...newAssessment, type: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {assessmentTypes.map((type) => (
                          <option key={type.id} value={type.id}>{type.icon} {type.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Course</label>
                      <input
                        type="text"
                        value={newAssessment.course}
                        onChange={(e) => setNewAssessment({ ...newAssessment, course: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="e.g., Web Development"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Deadline *</label>
                      <input
                        type="datetime-local"
                        value={newAssessment.deadline}
                        onChange={(e) => setNewAssessment({ ...newAssessment, deadline: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Time Limit (minutes, 0 = no limit)</label>
                      <input
                        type="number"
                        value={newAssessment.timeLimit}
                        onChange={(e) => setNewAssessment({ ...newAssessment, timeLimit: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        min="0"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                      <textarea
                        value={newAssessment.description}
                        onChange={(e) => setNewAssessment({ ...newAssessment, description: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        rows="2"
                        placeholder="Describe what this assessment covers..."
                      />
                    </div>
                  </div>
                </div>

                {/* Score Settings */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Score Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Maximum Score *</label>
                      <input
                        type="number"
                        value={newAssessment.maxScore}
                        onChange={(e) => setNewAssessment({ ...newAssessment, maxScore: parseInt(e.target.value) || 100 })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        min="1"
                        required
                      />
                      <p className="text-xs text-slate-500 mt-1">Total points possible</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Passing Score (%)</label>
                      <input
                        type="number"
                        value={newAssessment.passingScore}
                        onChange={(e) => setNewAssessment({ ...newAssessment, passingScore: parseInt(e.target.value) || 60 })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        min="0"
                        max="100"
                      />
                      <p className="text-xs text-slate-500 mt-1">Minimum % to pass</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={newAssessment.allowMultipleAttempts}
                          onChange={(e) => setNewAssessment({ ...newAssessment, allowMultipleAttempts: e.target.checked })}
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-slate-700">Allow multiple attempts</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Questions */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">
                    Questions ({newAssessment.questions.length}) - Total Points: {calculateTotalPoints()}
                  </h3>
                  
                  {newAssessment.questions.length > 0 && (
                    <div className="space-y-3 mb-6">
                      {newAssessment.questions.map((q, index) => (
                        <div key={q._id} className="bg-white border border-slate-200 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="font-medium text-slate-900">
                                {index + 1}. {q.questionText}
                              </p>
                              <p className="text-sm text-slate-500 mt-1">
                                {questionTypes.find(t => t.id === q.questionType)?.name} • {q.points} point{q.points > 1 ? 's' : ''}
                              </p>
                            </div>
                            <button
                              onClick={() => removeQuestion(index)}
                              className="text-red-600 hover:text-red-800 text-sm font-medium"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add Question Form */}
                  <div className="bg-white border-2 border-dashed border-slate-300 rounded-xl p-6">
                    <h4 className="font-medium text-slate-900 mb-4">Add New Question</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Question Type</label>
                        <select
                          value={currentQuestion.questionType}
                          onChange={(e) => setCurrentQuestion({ 
                            ...currentQuestion, 
                            questionType: e.target.value,
                            options: e.target.value === "multiple_choice" ? ["", ""] : [],
                            correctAnswer: ""
                          })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          {questionTypes.map((type) => (
                            <option key={type.id} value={type.id}>{type.icon} {type.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Question Text *</label>
                        <textarea
                          value={currentQuestion.questionText}
                          onChange={(e) => setCurrentQuestion({ ...currentQuestion, questionText: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          rows="2"
                          placeholder="Enter your question..."
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Points</label>
                          <input
                            type="number"
                            value={currentQuestion.points}
                            onChange={(e) => setCurrentQuestion({ ...currentQuestion, points: parseInt(e.target.value) || 1 })}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            min="1"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Correct Answer</label>
                          {(currentQuestion.questionType === "multiple_choice" || currentQuestion.questionType === "true_false") ? (
                            <select
                              value={currentQuestion.correctAnswer}
                              onChange={(e) => setCurrentQuestion({ ...currentQuestion, correctAnswer: e.target.value })}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                              <option value="">Select correct answer</option>
                              {currentQuestion.questionType === "true_false" ? (
                                <>
                                  <option value="true">True</option>
                                  <option value="false">False</option>
                                </>
                              ) : (
                                currentQuestion.options.map((opt, idx) => (
                                  opt && <option key={idx} value={opt}>Option {idx + 1}: {opt}</option>
                                ))
                              )}
                            </select>
                          ) : (
                            <input
                              type="text"
                              value={currentQuestion.correctAnswer}
                              onChange={(e) => setCurrentQuestion({ ...currentQuestion, correctAnswer: e.target.value })}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              placeholder={currentQuestion.questionType === "essay" ? "Will be graded manually" : "Enter correct answer"}
                            />
                          )}
                        </div>
                      </div>
                      {currentQuestion.questionType === "multiple_choice" && (
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Options</label>
                          <div className="space-y-2">
                            {currentQuestion.options.map((option, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <input
                                  type="text"
                                  value={option}
                                  onChange={(e) => updateOption(index, e.target.value)}
                                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                  placeholder={`Option ${index + 1}`}
                                />
                                {currentQuestion.options.length > 2 && (
                                  <button
                                    onClick={() => removeOption(index)}
                                    className="text-red-600 hover:text-red-800"
                                  >
                                    ✕
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                          <button
                            onClick={addOption}
                            className="mt-2 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                          >
                            + Add Option
                          </button>
                        </div>
                      )}
                      <button
                        onClick={addQuestion}
                        disabled={!currentQuestion.questionText}
                        className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
                      >
                        Add Question
                      </button>
                    </div>
                  </div>
                </div>

                {/* Assign Students */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Assign to Students</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                    {students.map((student) => (
                      <label key={student._id} className="flex items-center space-x-2 p-2 hover:bg-slate-100 rounded cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newAssessment.assignedTo.includes(student._id)}
                          onChange={() => toggleStudentAssignment(student._id)}
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-slate-700">{student.firstname} {student.lastname}</span>
                      </label>
                    ))}
                  </div>
                  <p className="text-sm text-slate-500 mt-2">
                    {newAssessment.assignedTo.length} student(s) selected
                  </p>
                </div>

                {/* Submit */}
                <div className="flex space-x-4">
                  <button
                    onClick={handleCreateAssessment}
                    disabled={!newAssessment.title || !newAssessment.deadline || newAssessment.questions.length === 0}
                    className="flex-1 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
                  >
                    Create Assessment
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 bg-slate-300 text-slate-700 rounded-lg hover:bg-slate-400 font-medium"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
