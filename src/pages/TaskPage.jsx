import React, { useState, useEffect } from "react";

const taskAreas = [
  { id: "programming", name: "Programming", icon: "💻", color: "from-blue-500 to-cyan-500", description: "Software development, coding challenges, and algorithm tasks" },
  { id: "design", name: "Design", icon: "🎨", color: "from-pink-500 to-rose-500", description: "UI/UX design, graphics, and creative assignments" },
  { id: "marketing", name: "Marketing", icon: "📈", color: "from-green-500 to-emerald-500", description: "Digital marketing, SEO, and campaign strategies" },
  { id: "datascience", name: "Data Science", icon: "📊", color: "from-purple-500 to-indigo-500", description: "Data analysis, ML models, and statistics" },
  { id: "business", name: "Business", icon: "💼", color: "from-amber-500 to-orange-500", description: "Business strategy, finance, and management" },
  { id: "communication", name: "Communication", icon: "💬", color: "from-teal-500 to-cyan-500", description: "Writing, presentations, and public speaking" },
  { id: "science", name: "Science", icon: "🔬", color: "from-emerald-500 to-teal-500", description: "Physics, chemistry, biology, and lab experiments" },
  { id: "math", name: "Mathematics", icon: "📐", color: "from-orange-500 to-amber-500", description: "Algebra, calculus, geometry, and statistics" },
  { id: "languages", name: "Languages", icon: "🌍", color: "from-red-500 to-pink-500", description: "English, Spanish, French, and other languages" },
  { id: "arts", name: "Arts & Music", icon: "🎭", color: "from-violet-500 to-purple-500", description: "Drawing, painting, music theory, and performance" },
  { id: "health", name: "Health & Wellness", icon: "🏥", color: "from-green-400 to-emerald-500", description: "Nutrition, fitness, mental health, and first aid" },
  { id: "law", name: "Law & Ethics", icon: "⚖️", color: "from-slate-600 to-slate-800", description: "Legal studies, ethics, and constitutional law" },
];

const aiTaskTemplates = {
  programming: [
    { title: "Build a REST API", description: "Create a RESTful API with proper endpoints for CRUD operations using your preferred framework", type: "project", priority: "high", course: "Web Development", area: "programming" },
    { title: "Solve Algorithm Challenge", description: "Implement a sorting algorithm with optimal time complexity for large datasets", type: "assignment", priority: "medium", course: "Algorithms", area: "programming" },
    { title: "Code Review Exercise", description: "Review and refactor the provided code snippet to improve performance and readability", type: "homework", priority: "low", course: "Software Engineering", area: "programming" },
    { title: "Database Design Project", description: "Design and implement a normalized database schema for an e-commerce application", type: "project", priority: "high", course: "Database Systems", area: "programming" },
    { title: "Unit Testing Quiz", description: "Complete the quiz on unit testing best practices and write tests for the given functions", type: "quiz", priority: "medium", course: "Software Testing", area: "programming" },
    { title: "Git Version Control", description: "Practice branching, merging, and resolving merge conflicts in a collaborative project", type: "homework", priority: "medium", course: "Version Control", area: "programming" },
  ],
  design: [
    { title: "Mobile App Wireframe", description: "Create low-fidelity wireframes for a fitness tracking mobile application", type: "project", priority: "high", course: "UI/UX Design", area: "design" },
    { title: "Brand Identity System", description: "Design a complete brand identity including logo, color palette, and typography guidelines", type: "project", priority: "high", course: "Graphic Design", area: "design" },
    { title: "Website Landing Page", description: "Design a modern landing page for a SaaS product with focus on conversion", type: "assignment", priority: "medium", course: "Web Design", area: "design" },
    { title: "Design System Quiz", description: "Test your knowledge on design system principles and atomic design methodology", type: "quiz", priority: "low", course: "Design Systems", area: "design" },
    { title: "Icon Set Creation", description: "Design a cohesive set of 24 icons for a productivity application", type: "homework", priority: "medium", course: "Icon Design", area: "design" },
    { title: "Typography Study", description: "Analyze and compare typography choices in famous design works", type: "homework", priority: "low", course: "Typography", area: "design" },
  ],
  marketing: [
    { title: "Social Media Strategy", description: "Develop a comprehensive social media content calendar for one month", type: "project", priority: "high", course: "Digital Marketing", area: "marketing" },
    { title: "SEO Audit Report", description: "Perform an SEO audit on a given website and provide optimization recommendations", type: "assignment", priority: "medium", course: "SEO", area: "marketing" },
    { title: "Email Campaign Design", description: "Create an engaging email campaign sequence for a product launch", type: "project", priority: "high", course: "Email Marketing", area: "marketing" },
    { title: "Marketing Analytics Quiz", description: "Test understanding of marketing metrics, KPIs, and analytics tools", type: "quiz", priority: "low", course: "Marketing Analytics", area: "marketing" },
    { title: "Competitor Analysis", description: "Research and analyze 3 competitors' marketing strategies and positioning", type: "homework", priority: "medium", course: "Marketing Strategy", area: "marketing" },
    { title: "Content Marketing Plan", description: "Create a content marketing strategy with blog posts, videos, and infographics", type: "project", priority: "high", course: "Content Marketing", area: "marketing" },
  ],
  datascience: [
    { title: "Exploratory Data Analysis", description: "Perform EDA on the provided dataset and create visualizations to uncover insights", type: "project", priority: "high", course: "Data Analysis", area: "datascience" },
    { title: "Machine Learning Model", description: "Build and train a classification model to predict the target variable", type: "project", priority: "high", course: "Machine Learning", area: "datascience" },
    { title: "Statistical Analysis Report", description: "Conduct statistical tests and interpret results for the given business problem", type: "assignment", priority: "medium", course: "Statistics", area: "datascience" },
    { title: "Data Visualization Challenge", description: "Create interactive dashboards using visualization tools like Tableau or Power BI", type: "homework", priority: "medium", course: "Data Visualization", area: "datascience" },
    { title: "Python for Data Science Quiz", description: "Demonstrate proficiency in pandas, numpy, and data manipulation techniques", type: "quiz", priority: "low", course: "Python Programming", area: "datascience" },
    { title: "Big Data Processing", description: "Process large datasets using Hadoop or Spark and analyze the results", type: "project", priority: "high", course: "Big Data", area: "datascience" },
  ],
  business: [
    { title: "Business Plan Development", description: "Create a comprehensive business plan for a new startup idea including market analysis", type: "project", priority: "high", course: "Entrepreneurship", area: "business" },
    { title: "Financial Analysis", description: "Analyze the financial statements of a company and provide investment recommendations", type: "assignment", priority: "high", course: "Finance", area: "business" },
    { title: "Market Research Report", description: "Conduct market research and present findings with actionable insights", type: "project", priority: "medium", course: "Marketing Research", area: "business" },
    { title: "Management Case Study", description: "Analyze and propose solutions for the given business management case study", type: "homework", priority: "medium", course: "Business Management", area: "business" },
    { title: "Leadership Skills Quiz", description: "Test knowledge of leadership theories, styles, and practical applications", type: "quiz", priority: "low", course: "Leadership", area: "business" },
    { title: "Investment Portfolio Analysis", description: "Build and analyze an investment portfolio based on risk tolerance and goals", type: "project", priority: "high", course: "Investment Analysis", area: "business" },
  ],
  communication: [
    { title: "Professional Email Writing", description: "Draft a series of professional emails for different business scenarios", type: "homework", priority: "medium", course: "Business Writing", area: "communication" },
    { title: "Presentation Design", description: "Create an engaging presentation on a technical topic with visual elements", type: "project", priority: "high", course: "Presentation Skills", area: "communication" },
    { title: "Technical Blog Post", description: "Write a comprehensive blog post explaining a technical concept for non-experts", type: "assignment", priority: "medium", course: "Technical Writing", area: "communication" },
    { title: "Public Speaking Practice", description: "Prepare and deliver a 5-minute presentation on the assigned topic", type: "project", priority: "high", course: "Public Speaking", area: "communication" },
    { title: "Negotiation Role Play", description: "Practice negotiation techniques through simulated business scenarios", type: "homework", priority: "low", course: "Negotiation", area: "communication" },
    { title: "Creative Writing Exercise", description: "Write a short story or creative piece using prescribed narrative techniques", type: "homework", priority: "low", course: "Creative Writing", area: "communication" },
  ],
  science: [
    { title: "Physics Lab Report", description: "Conduct and document a physics experiment analyzing motion and forces", type: "project", priority: "high", course: "Physics", area: "science" },
    { title: "Chemical Reaction Analysis", description: "Investigate chemical reactions and present findings with balanced equations", type: "project", priority: "high", course: "Chemistry", area: "science" },
    { title: "Biology Research Project", description: "Research a biological system and create a comprehensive report with diagrams", type: "project", priority: "high", course: "Biology", area: "science" },
    { title: "Scientific Method Quiz", description: "Demonstrate understanding of the scientific method and experimental design", type: "quiz", priority: "medium", course: "Scientific Method", area: "science" },
    { title: "Environmental Study", description: "Analyze environmental factors affecting a local ecosystem", type: "assignment", priority: "medium", course: "Environmental Science", area: "science" },
    { title: "Astronomy Observation", description: "Observe and document celestial phenomena with detailed analysis", type: "homework", priority: "medium", course: "Astronomy", area: "science" },
  ],
  math: [
    { title: "Calculus Problem Set", description: "Solve advanced calculus problems including derivatives, integrals, and limits", type: "assignment", priority: "high", course: "Calculus", area: "math" },
    { title: "Algebraic Equations Quiz", description: "Solve complex algebraic equations and systems of linear equations", type: "quiz", priority: "medium", course: "Algebra", area: "math" },
    { title: "Geometry Construction", description: "Complete geometric constructions using compass and straightedge", type: "homework", priority: "medium", course: "Geometry", area: "math" },
    { title: "Statistics Project", description: "Collect data and perform statistical analysis with hypothesis testing", type: "project", priority: "high", course: "Statistics", area: "math" },
    { title: "Trigonometry Review", description: "Master trigonometric functions and their applications in real-world problems", type: "assignment", priority: "medium", course: "Trigonometry", area: "math" },
    { title: "Linear Algebra", description: "Work with matrices, vectors, and linear transformations", type: "project", priority: "high", course: "Linear Algebra", area: "math" },
  ],
  languages: [
    { title: "Essay Writing", description: "Write a well-structured essay on a given topic with proper citations", type: "assignment", priority: "high", course: "English", area: "languages" },
    { title: "Vocabulary Quiz", description: "Complete vocabulary exercises and demonstrate understanding of new words", type: "quiz", priority: "medium", course: "English", area: "languages" },
    { title: "Spanish Conversation Practice", description: "Practice conversational Spanish through role-play scenarios", type: "homework", priority: "medium", course: "Spanish", area: "languages" },
    { title: "French Grammar Test", description: "Demonstrate proficiency in French grammar and sentence structure", type: "quiz", priority: "medium", course: "French", area: "languages" },
    { title: "Translation Exercise", description: "Translate a passage from one language to another maintaining context", type: "assignment", priority: "medium", course: "Translation", area: "languages" },
    { title: "Cultural Presentation", description: "Create a presentation about the culture associated with your language of study", type: "project", priority: "high", course: "Cultural Studies", area: "languages" },
  ],
  arts: [
    { title: "Portrait Drawing", description: "Create a realistic portrait drawing using various shading techniques", type: "project", priority: "high", course: "Drawing", area: "arts" },
    { title: "Color Theory Quiz", description: "Test understanding of color mixing, harmony, and psychological effects", type: "quiz", priority: "low", course: "Color Theory", area: "arts" },
    { title: "Music Composition", description: "Compose an original piece of music demonstrating knowledge of theory", type: "project", priority: "high", course: "Music Theory", area: "arts" },
    { title: "Watercolor Painting", description: "Create a watercolor painting using various wet and dry techniques", type: "project", priority: "medium", course: "Painting", area: "arts" },
    { title: "Art History Report", description: "Research and write about an art movement or famous artist", type: "assignment", priority: "medium", course: "Art History", area: "arts" },
    { title: "Digital Art Creation", description: "Create digital artwork using graphic design software and techniques", type: "project", priority: "high", course: "Digital Art", area: "arts" },
  ],
  health: [
    { title: "Nutrition Analysis", description: "Analyze dietary habits and create a balanced meal plan for a week", type: "project", priority: "high", course: "Nutrition", area: "health" },
    { title: "Fitness Assessment", description: "Design a personalized fitness program based on individual goals", type: "project", priority: "high", course: "Fitness", area: "health" },
    { title: "Mental Health Quiz", description: "Test knowledge of mental health awareness and coping strategies", type: "quiz", priority: "low", course: "Mental Health", area: "health" },
    { title: "First Aid Certification", description: "Complete first aid training and demonstrate emergency response skills", type: "project", priority: "high", course: "First Aid", area: "health" },
    { title: "Health Research Paper", description: "Research a health topic and present findings with scientific backing", type: "assignment", priority: "medium", course: "Health Science", area: "health" },
    { title: "Yoga Practice Journal", description: "Document a month of yoga practice with reflections and progress notes", type: "homework", priority: "low", course: "Yoga", area: "health" },
  ],
  law: [
    { title: "Constitutional Analysis", description: "Analyze constitutional provisions and their applications in real cases", type: "assignment", priority: "high", course: "Constitutional Law", area: "law" },
    { title: "Ethics Case Study", description: "Evaluate ethical dilemmas and propose solutions using ethical frameworks", type: "project", priority: "medium", course: "Ethics", area: "law" },
    { title: "Contract Drafting", description: "Draft a simple contract with proper legal language and clauses", type: "project", priority: "high", course: "Contract Law", area: "law" },
    { title: "Legal Terminology Quiz", description: "Demonstrate understanding of key legal terms and their applications", type: "quiz", priority: "medium", course: "Legal Terminology", area: "law" },
    { title: "Moot Court Preparation", description: "Prepare arguments for a simulated court case presentation", type: "project", priority: "high", course: "Litigation", area: "law" },
    { title: "Human Rights Essay", description: "Write an essay analyzing human rights issues in contemporary society", type: "assignment", priority: "medium", course: "Human Rights", area: "law" },
  ],
};

const generateDeadline = () => {
  const today = new Date();
  const daysToAdd = Math.floor(Math.random() * 14) + 3;
  const deadline = new Date(today);
  deadline.setDate(today.getDate() + daysToAdd);
  return deadline.toISOString().split("T")[0];
};

export default function TaskPage() {
  const [activeTab, setActiveTab] = useState("assigned");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selectedArea, setSelectedArea] = useState(null);
  const [generatedTasks, setGeneratedTasks] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    type: "homework",
    description: "",
    deadline: "",
    priority: "medium",
    course: "",
    assignedBy: "",
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/tasks");
      const data = await res.json();
      if (Array.isArray(data)) {
        setTasks(data);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });
      if (res.ok) {
        const task = await res.json();
        setTasks([...tasks, task]);
        setNewTask({
          title: "",
          type: "homework",
          description: "",
          deadline: "",
          priority: "medium",
          course: "",
          assignedBy: "",
        });
        setShowCreateForm(false);
      }
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setTasks(tasks.filter((t) => t._id !== id));
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    try {
      const res = await fetch(`http://localhost:3000/api/tasks/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...task, status: newStatus }),
      });
      if (res.ok) {
        const updated = await res.json();
        setTasks(tasks.map((t) => (t._id === task._id ? updated : t)));
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const getStatusColor = (status) => {
    return status === "completed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800";
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isOverdue = (deadline) => {
    return getDaysUntilDeadline(deadline) < 0;
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "pending").length;

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-indigo-600 font-semibold">Tasks</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">Task Management</h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage assignments, track deadlines, and monitor task completion.
          </p>
        </div>

        <div className="flex space-x-1 mb-6 bg-white p-1 rounded-xl shadow-sm border border-slate-200 flex-wrap">
          <button
            onClick={() => { setActiveTab("assigned"); setFilter("all"); }}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors min-w-[100px] ${
              activeTab === "assigned" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Assigned tasks
          </button>
          <button
            onClick={() => setActiveTab("deadlines")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors min-w-[100px] ${
              activeTab === "deadlines" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Deadlines
          </button>
          <button
            onClick={() => setActiveTab("status")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors min-w-[100px] ${
              activeTab === "status" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Task status
          </button>
          <button
            onClick={() => setActiveTab("create")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors min-w-[100px] ${
              activeTab === "create" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Task creation
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors min-w-[100px] ${
              activeTab === "ai" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            AI Tasks
          </button>
          <a
            href="/assessments"
            className="flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors min-w-[100px] text-center bg-purple-100 text-purple-700 hover:bg-purple-200"
          >
            🧠 Assessments
          </a>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          {activeTab === "assigned" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Assigned tasks</h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setFilter("all")}
                    className={`px-3 py-1 text-sm rounded-lg ${filter === "all" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilter("pending")}
                    className={`px-3 py-1 text-sm rounded-lg ${filter === "pending" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                  >
                    Pending
                  </button>
                  <button
                    onClick={() => setFilter("completed")}
                    className={`px-3 py-1 text-sm rounded-lg ${filter === "completed" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                  >
                    Completed
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-12 text-slate-500">Loading tasks...</div>
              ) : filteredTasks.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <p>No tasks found. Create a new task to get started.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredTasks.map((task) => (
                    <div key={task._id} className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-bold text-slate-900">{task.title}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                              {task.status}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                          </div>
                          <p className="text-slate-600 mb-3">{task.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            {task.course && <span>📚 {task.course}</span>}
                            {task.assignedBy && <span>👨‍🏫 {task.assignedBy}</span>}
                            {task.deadline && <span>📅 {new Date(task.deadline).toLocaleDateString()}</span>}
                          </div>
                        </div>
                        <div className="text-right flex items-center gap-2">
                          {task.status === "completed" && task.score && (
                            <div className="text-2xl font-bold text-green-600 mr-4">{task.score}</div>
                          )}
                          <button
                            onClick={() => handleToggleStatus(task)}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
                          >
                            {task.status === "completed" ? "Undo" : "Complete"}
                          </button>
                          <button
                            onClick={() => handleDeleteTask(task._id)}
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

          {activeTab === "deadlines" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">Deadlines</h2>
              {tasks.filter(task => task.status === "pending").length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <p>No pending tasks with deadlines.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {tasks
                    .filter(task => task.status === "pending")
                    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
                    .map((task) => {
                      const daysLeft = getDaysUntilDeadline(task.deadline);
                      const overdue = isOverdue(task.deadline);
                      return (
                        <div key={task._id} className={`border rounded-xl p-6 ${overdue ? "border-red-300 bg-red-50" : "border-slate-200"}`}>
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-slate-900 mb-2">{task.title}</h3>
                              <p className="text-slate-600 mb-3">{task.description}</p>
                              <div className="flex items-center space-x-4 text-sm">
                                <span className="text-slate-500">📅 Due: {new Date(task.deadline).toLocaleDateString()}</span>
                                <span className={`font-medium ${overdue ? "text-red-600" : daysLeft <= 3 ? "text-orange-600" : "text-green-600"}`}>
                                  {overdue ? `Overdue by ${Math.abs(daysLeft)} days` : `${daysLeft} days left`}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className={`text-2xl font-bold mb-2 ${overdue ? "text-red-600" : daysLeft <= 3 ? "text-orange-600" : "text-green-600"}`}>
                                {overdue ? "⚠️" : daysLeft <= 3 ? "⏰" : "✅"}
                              </div>
                              <button
                                onClick={() => handleToggleStatus(task)}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
                              >
                                Complete
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}

          {activeTab === "status" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">Task status</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✅</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-green-800">Completed Tasks</h3>
                      <p className="text-green-600">Tasks you've finished</p>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-green-800 mb-2">{completedTasks}</div>
                  <div className="w-full bg-green-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: tasks.length > 0 ? `${(completedTasks / tasks.length) * 100}%` : "0%" }}
                    ></div>
                  </div>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">⏳</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-yellow-800">Pending Tasks</h3>
                      <p className="text-yellow-600">Tasks awaiting completion</p>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-yellow-800 mb-2">{pendingTasks}</div>
                  <div className="w-full bg-yellow-200 rounded-full h-2">
                    <div
                      className="bg-yellow-600 h-2 rounded-full"
                      style={{ width: tasks.length > 0 ? `${(pendingTasks / tasks.length) * 100}%` : "0%" }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">All Tasks by Status</h3>
                {tasks.map((task) => (
                  <div key={task._id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${task.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}></div>
                      <div>
                        <h4 className="font-medium text-slate-900">{task.title}</h4>
                        <p className="text-sm text-slate-500">{task.type} • Due: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "No deadline"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                      <button
                        onClick={() => handleToggleStatus(task)}
                        className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
                      >
                        Toggle
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "create" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Task creation</h2>
                <button
                  onClick={() => setShowCreateForm(!showCreateForm)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium"
                >
                  {showCreateForm ? "Cancel" : "Create New Task"}
                </button>
              </div>

              {showCreateForm && (
                <form onSubmit={handleCreateTask} className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Create New Task</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Task Title</label>
                        <input
                          type="text"
                          value={newTask.title}
                          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          placeholder="Enter task title"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Task Type</label>
                        <select
                          value={newTask.type}
                          onChange={(e) => setNewTask({ ...newTask, type: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="homework">Homework</option>
                          <option value="quiz">Quiz</option>
                          <option value="project">Project</option>
                          <option value="assignment">Assignment</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                      <textarea
                        rows="4"
                        value={newTask.description}
                        onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Enter task description"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Course</label>
                        <input
                          type="text"
                          value={newTask.course}
                          onChange={(e) => setNewTask({ ...newTask, course: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          placeholder="Course name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
                        <select
                          value={newTask.priority}
                          onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Deadline</label>
                        <input
                          type="date"
                          value={newTask.deadline}
                          onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Assigned By</label>
                      <input
                        type="text"
                        value={newTask.assignedBy}
                        onChange={(e) => setNewTask({ ...newTask, assignedBy: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Instructor name"
                      />
                    </div>
                    <div className="flex space-x-4">
                      <button
                        type="submit"
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 font-medium"
                      >
                        Create Task
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowCreateForm(false)}
                        className="bg-slate-300 text-slate-700 px-6 py-2 rounded-lg hover:bg-slate-400 font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div className="mt-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Task Types:</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-bold text-blue-800 mb-2">📝 Homework assignments</h4>
                    <p className="text-sm text-blue-600">Written assignments and exercises to reinforce learning</p>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="font-bold text-purple-800 mb-2">🧠 Quizzes</h4>
                    <p className="text-sm text-purple-600">Quick assessments to test understanding of concepts</p>
                  </div>
<div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-bold text-green-800 mb-2">🚀 Projects</h4>
              <p className="text-sm text-green-600">Comprehensive assignments that combine multiple skills</p>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-indigo-900 mb-2">🧠 Interactive Assessments</h3>
                <p className="text-indigo-700 text-sm">
                  Create quizzes, tests, and exams with automatic grading and max score settings.
                  Students can take assessments and see results immediately.
                </p>
              </div>
              <div className="flex space-x-3">
                <a
                  href="/assessments"
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
                >
                  Take Assessment
                </a>
                <a
                  href="/assessments/create"
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
                >
                  Create Assessment
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    )}

    {activeTab === "ai" && (
            <div>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-4">
                  <span className="text-3xl">🤖</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">AI-Generated Tasks</h2>
                <p className="text-slate-500 max-w-xl mx-auto">
                  Select an area of study to generate personalized tasks and lessons from all around the world. 
                  Tasks are intelligently created based on your learning goals.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                {taskAreas.map((area) => (
                  <button
                    key={area.id}
                    onClick={() => {
                      setSelectedArea(area);
                      setIsGenerating(true);
                      setTimeout(() => {
                        const templates = aiTaskTemplates[area.id] || [];
                        setGeneratedTasks(templates.map(t => ({
                          ...t,
                          deadline: generateDeadline(),
                          assignedBy: "AI Assistant",
                          status: "pending",
                          generatedAt: new Date().toISOString(),
                        })));
                        setIsGenerating(false);
                      }, 1500);
                    }}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                      selectedArea?.id === area.id
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-slate-200 bg-white hover:border-indigo-300"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${area.color} flex items-center justify-center text-2xl mb-3 mx-auto`}>
                      {area.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 text-center">{area.name}</h3>
                    <p className="text-xs text-slate-500 text-center mt-1 line-clamp-2">{area.description}</p>
                  </button>
                ))}
              </div>

              {isGenerating && (
                <div className="text-center py-12">
                  <div className="inline-flex items-center gap-3 px-6 py-3 bg-indigo-50 rounded-full">
                    <svg className="animate-spin w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span className="text-indigo-600 font-medium">Generating tasks with AI...</span>
                  </div>
                </div>
              )}

              {!isGenerating && generatedTasks.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-900">
                      {selectedArea?.icon} {selectedArea?.name} Tasks
                      <span className="ml-2 text-sm font-normal text-slate-500">({generatedTasks.length} tasks)</span>
                    </h3>
                    <button
                      onClick={() => setGeneratedTasks([])}
                      className="text-sm text-slate-500 hover:text-slate-700"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-4">
                    {generatedTasks.map((task, index) => (
                      <div key={index} className={`border rounded-xl p-6 bg-gradient-to-r from-slate-50 to-white ${task.priority === "high" ? "border-l-4 border-l-red-500" : task.priority === "medium" ? "border-l-4 border-l-amber-500" : "border-l-4 border-l-blue-500"}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="text-2xl">{selectedArea?.icon}</span>
                              <h4 className="text-lg font-bold text-slate-900">{task.title}</h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                                {task.type}
                              </span>
                            </div>
                            <p className="text-slate-600 mb-3">{task.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-slate-500">
                              <span>📚 {task.course}</span>
                              <span>🤖 AI Generated</span>
                              <span>📅 Due: {new Date(task.deadline).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <button
                            onClick={async () => {
                              try {
                                const res = await fetch("http://localhost:3000/api/tasks", {
                                  method: "POST",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify(task),
                                });
                                if (res.ok) {
                                  const newTask = await res.json();
                                  setTasks([...tasks, newTask]);
                                  setGeneratedTasks(generatedTasks.filter((_, i) => i !== index));
                                }
                              } catch (error) {
                                console.error("Error adding AI task:", error);
                              }
                            }}
                            className="ml-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium flex items-center gap-2"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Add to Tasks
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-200">
                    <p className="text-sm text-indigo-700">
                      <span className="font-bold">💡 Tip:</span> Click "Add to Tasks" to add AI-generated tasks to your task list. 
                      You can also add all tasks at once from different areas to create a comprehensive learning plan.
                    </p>
                  </div>
                </div>
              )}

              {!isGenerating && generatedTasks.length === 0 && selectedArea && (
                <div className="text-center py-8">
                  <p className="text-slate-500">Select an area above to generate AI tasks</p>
                </div>
              )}

              {!isGenerating && generatedTasks.length === 0 && !selectedArea && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl mb-4">🎯</div>
                    <h3 className="text-xl font-bold mb-2">Personalized Learning</h3>
                    <p className="text-blue-100 text-sm">AI generates tasks tailored to your skill level and learning objectives across all subject areas.</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl mb-4">🌍</div>
                    <h3 className="text-xl font-bold mb-2">Worldwide Curriculum</h3>
                    <p className="text-purple-100 text-sm">Access tasks from top universities and industries around the world, covering all major fields of study.</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl mb-4">⚡</div>
                    <h3 className="text-xl font-bold mb-2">Instant Generation</h3>
                    <p className="text-green-100 text-sm">Get high-quality tasks instantly. No waiting - AI creates comprehensive assignments in seconds.</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-6 text-white">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl mb-4">📊</div>
                    <h3 className="text-xl font-bold mb-2">Progress Tracking</h3>
                    <p className="text-amber-100 text-sm">Track your progress across all areas and see your improvement over time with detailed analytics.</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
