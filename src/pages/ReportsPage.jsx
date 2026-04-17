import React, { useState } from "react";

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const performanceData = {
    overall: {
      completedTasks: 12,
      totalTasks: 15,
      averageScore: 92,
      studyHours: 45,
      streakDays: 7,
    },
    courses: [
      {
        name: "Frontend Development Bootcamp",
        progress: 75,
        completedLessons: 15,
        totalLessons: 20,
        averageScore: 94,
        timeSpent: 28,
        grade: "A",
      },
      {
        name: "Backend Development with Node.js",
        progress: 60,
        completedLessons: 12,
        totalLessons: 20,
        averageScore: 89,
        timeSpent: 17,
        grade: "B+",
      },
    ],
    recentActivity: [
      { date: "2024-04-08", action: "Completed quiz", course: "Frontend Development", score: 96 },
      { date: "2024-04-07", action: "Submitted assignment", course: "Backend Development", score: 92 },
      { date: "2024-04-06", action: "Watched lesson", course: "Frontend Development", score: null },
      { date: "2024-04-05", action: "Completed homework", course: "Frontend Development", score: 98 },
      { date: "2024-04-04", action: "Attended live session", course: "Backend Development", score: null },
    ],
    weeklyProgress: [
      { day: "Mon", hours: 2.5, tasks: 2 },
      { day: "Tue", hours: 3.0, tasks: 3 },
      { day: "Wed", hours: 1.5, tasks: 1 },
      { day: "Thu", hours: 4.0, tasks: 4 },
      { day: "Fri", hours: 2.0, tasks: 2 },
      { day: "Sat", hours: 5.0, tasks: 3 },
      { day: "Sun", hours: 3.0, tasks: 2 },
    ],
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case "A": return "text-green-600 bg-green-100";
      case "B+": return "text-blue-600 bg-blue-100";
      case "B": return "text-yellow-600 bg-yellow-100";
      case "C": return "text-orange-600 bg-orange-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-indigo-600 font-semibold">Reports</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">Analytics → Performance tracking</h1>
          <p className="mt-2 text-sm text-slate-500">
            Track your learning progress, analyze performance, and identify areas for improvement.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "overview"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("courses")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "courses"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Course Analytics
          </button>
          <button
            onClick={() => setActiveTab("progress")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "progress"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Progress Tracking
          </button>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {activeTab === "overview" && (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    {performanceData.overall.completedTasks}/{performanceData.overall.totalTasks}
                  </div>
                  <p className="text-sm text-slate-600">Tasks Completed</p>
                  <div className="mt-2 w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(performanceData.overall.completedTasks / performanceData.overall.totalTasks) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    {performanceData.overall.averageScore}%
                  </div>
                  <p className="text-sm text-slate-600">Average Score</p>
                  <div className="mt-2 w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${performanceData.overall.averageScore}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    {performanceData.overall.studyHours}h
                  </div>
                  <p className="text-sm text-slate-600">Study Hours</p>
                  <p className="text-xs text-slate-500 mt-1">This month</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    {performanceData.overall.streakDays}
                  </div>
                  <p className="text-sm text-slate-600">Day Streak</p>
                  <p className="text-xs text-slate-500 mt-1">Keep it up!</p>
                </div>
              </div>

              {/* Weekly Progress Chart */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Weekly Progress</h3>
                <div className="grid grid-cols-7 gap-4">
                  {performanceData.weeklyProgress.map((day, index) => (
                    <div key={index} className="text-center">
                      <div className="mb-2">
                        <div className="text-sm font-medium text-slate-600 mb-1">{day.day}</div>
                        <div
                          className="bg-indigo-600 rounded-t mx-auto"
                          style={{
                            width: '30px',
                            height: `${Math.max(day.hours * 8, 20)}px`,
                          }}
                        ></div>
                      </div>
                      <div className="text-xs text-slate-500">
                        {day.hours}h • {day.tasks} tasks
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {performanceData.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-b-0">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                          {activity.score ? (
                            <span className="text-sm font-bold text-green-600">{activity.score}</span>
                          ) : (
                            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{activity.action}</p>
                          <p className="text-sm text-slate-500">{activity.course}</p>
                        </div>
                      </div>
                      <span className="text-sm text-slate-500">{activity.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "courses" && (
            <div className="space-y-6">
              {performanceData.courses.map((course, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{course.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-slate-600">
                        <span>📚 {course.completedLessons}/{course.totalLessons} lessons</span>
                        <span>⏱️ {course.timeSpent} hours studied</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(course.grade)}`}>
                          Grade: {course.grade}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-slate-900 mb-1">{course.averageScore}%</div>
                      <p className="text-sm text-slate-600">Average Score</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm text-slate-600 mb-2">
                      <span>Course Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-slate-900">{course.completedLessons}</div>
                      <p className="text-sm text-slate-600">Completed</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-slate-900">{course.totalLessons - course.completedLessons}</div>
                      <p className="text-sm text-slate-600">Remaining</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-slate-900">{course.timeSpent}h</div>
                      <p className="text-sm text-slate-600">Time Spent</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-slate-900">{course.averageScore}%</div>
                      <p className="text-sm text-slate-600">Avg Score</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "progress" && (
            <div className="space-y-6">
              {/* Learning Goals */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Learning Goals & Milestones</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-green-800">Complete Frontend Development Course</p>
                        <p className="text-sm text-green-600">Achieved on April 5, 2024</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-green-600">Completed</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-blue-800">Maintain 90%+ Average Score</p>
                        <p className="text-sm text-blue-600">Current: 92% - On track!</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-blue-600">In Progress</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-yellow-800">Complete Backend Development Course</p>
                        <p className="text-sm text-yellow-600">Deadline: April 30, 2024 (26 days left)</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-yellow-600">Pending</span>
                  </div>
                </div>
              </div>

              {/* Study Time Analysis */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Study Time Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-indigo-600 mb-2">45h</div>
                    <p className="text-sm text-slate-600">Total Study Time</p>
                    <p className="text-xs text-slate-500">This month</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">3.2h</div>
                    <p className="text-sm text-slate-600">Daily Average</p>
                    <p className="text-xs text-slate-500">Last 14 days</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">7</div>
                    <p className="text-sm text-slate-600">Active Days</p>
                    <p className="text-xs text-slate-500">This week</p>
                  </div>
                </div>
              </div>

              {/* Performance Insights */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Performance Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-medium text-green-800 mb-2">🎯 Strengths</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Excellent performance in quizzes (avg. 96%)</li>
                      <li>• Consistent daily study routine</li>
                      <li>• Strong understanding of React concepts</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-medium text-yellow-800 mb-2">📈 Areas for Improvement</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• Backend development concepts need more practice</li>
                      <li>• Could improve time management for assignments</li>
                      <li>• More participation in group discussions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}