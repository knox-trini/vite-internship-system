import React, { useState, useEffect } from "react";

export default function LessonPage() {
  const [activeTab, setActiveTab] = useState("list");
  const [lessons, setLessons] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newLesson, setNewLesson] = useState({
    title: "",
    category: "",
    duration: "",
    status: "Draft",
    content: "",
  });

  const [newCourse, setNewCourse] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    fetchLessons();
    fetchCourses();
  }, []);

  const fetchLessons = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/lessons");
      const data = await res.json();
      if (Array.isArray(data)) setLessons(data);
    } catch (error) {
      console.error("Error fetching lessons:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/courses");
      const data = await res.json();
      if (Array.isArray(data)) setCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const handleCreateLesson = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/lessons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLesson),
      });
      if (res.ok) {
        const lesson = await res.json();
        setLessons([...lessons, lesson]);
        setNewLesson({ title: "", category: "", duration: "", status: "Draft", content: "" });
      }
    } catch (error) {
      console.error("Error creating lesson:", error);
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCourse),
      });
      if (res.ok) {
        const course = await res.json();
        setCourses([...courses, course]);
        setNewCourse({ title: "", description: "" });
      }
    } catch (error) {
      console.error("Error creating course:", error);
    }
  };

  const handleDeleteLesson = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/lessons/${id}`, { method: "DELETE" });
      if (res.ok) setLessons(lessons.filter((l) => l._id !== id));
    } catch (error) {
      console.error("Error deleting lesson:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-indigo-600 font-semibold">Lessons</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">Lesson Management</h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage lessons, modules, and course content for your students.
          </p>
        </div>

        <div className="flex space-x-1 mb-6 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button
            onClick={() => setActiveTab("list")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "list" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            List of lessons/modules
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "categories" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Lesson categories or courses
          </button>
          <button
            onClick={() => setActiveTab("editor")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "editor" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Lesson editor
          </button>
          <button
            onClick={() => setActiveTab("viewer")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "viewer" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Lesson viewer
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          {activeTab === "list" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">List of lessons/modules</h2>
              {loading ? (
                <p className="text-center text-slate-500 py-8">Loading lessons...</p>
              ) : lessons.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-slate-500 mb-4">No lessons found. Create one below.</p>
                  <button
                    onClick={() => setActiveTab("editor")}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium"
                  >
                    Add New Lesson
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Title</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Category</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Duration</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Students</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lessons.map((lesson) => (
                        <tr key={lesson._id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="py-3 px-4 font-medium text-slate-900">{lesson.title}</td>
                          <td className="py-3 px-4 text-slate-600">{lesson.category || "—"}</td>
                          <td className="py-3 px-4 text-slate-600">{lesson.duration || "—"}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                lesson.status === "Published" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {lesson.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-600">{lesson.students || 0}</td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleDeleteLesson(lesson._id)}
                              className="text-red-600 hover:text-red-800 font-medium"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "categories" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">Courses</h2>
              {courses.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-slate-500 mb-4">No courses found. Create one below.</p>
                  <form onSubmit={handleCreateCourse} className="max-w-md mx-auto space-y-4">
                    <input
                      type="text"
                      value={newCourse.title}
                      onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                      placeholder="Course title"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      required
                    />
                    <textarea
                      value={newCourse.description}
                      onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                      placeholder="Course description"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      rows="3"
                    />
                    <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                      Create Course
                    </button>
                  </form>
                </div>
              ) : (
                <div className="space-y-8">
                  {courses.map((course) => (
                    <div key={course._id} className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{course.title}</h3>
                      <p className="text-slate-600 text-sm mb-4">{course.description}</p>
                      <p className="text-sm text-slate-500">
                        {course.lessons ? course.lessons.length : 0} lessons
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "editor" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">Lesson editor</h2>
              <form onSubmit={handleCreateLesson} className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Lesson Title</label>
                  <input
                    type="text"
                    value={newLesson.title}
                    onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Enter lesson title"
                    required
                  />
                </div>
                <div className="mb-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                    <input
                      type="text"
                      value={newLesson.category}
                      onChange={(e) => setNewLesson({ ...newLesson, category: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="e.g., Frontend Development"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Duration</label>
                    <input
                      type="text"
                      value={newLesson.duration}
                      onChange={(e) => setNewLesson({ ...newLesson, duration: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="e.g., 45 min"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                  <select
                    value={newLesson.status}
                    onChange={(e) => setNewLesson({ ...newLesson, status: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Content</label>
                  <textarea
                    rows="8"
                    value={newLesson.content}
                    onChange={(e) => setNewLesson({ ...newLesson, content: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Enter lesson content..."
                  />
                </div>
                <div className="flex space-x-4">
                  <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium">
                    Save Lesson
                  </button>
                  <button type="reset" className="bg-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-400 font-medium">
                    Clear
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === "viewer" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">Lesson viewer</h2>
              {lessons.length > 0 ? (
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{lessons[0].title}</h3>
                    <p className="text-slate-600 mb-4">{lessons[0].category || "No category"}</p>
                    <div className="flex items-center space-x-4 text-sm text-slate-500">
                      <span>Duration: {lessons[0].duration || "N/A"}</span>
                      <span>Status: {lessons[0].status}</span>
                    </div>
                  </div>
                  <div className="prose max-w-none mb-6">
                    <p>{lessons[0].content || "No content available."}</p>
                  </div>
                  <div className="flex space-x-4">
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium">
                      Mark as Complete
                    </button>
                    <button className="bg-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-400 font-medium">
                      Next Lesson
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500">
                  <p>No lessons available. Create a lesson first.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
