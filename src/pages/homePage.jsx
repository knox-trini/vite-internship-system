import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const HeartIcon = ({ filled }) => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill={filled ? "#ef4444" : "none"} stroke={filled ? "#ef4444" : "white"} strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const ChevronLeft = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="15,18 9,12 15,6" />
  </svg>
);
const ChevronRight = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="9,18 15,12 9,6" />
  </svg>
);
const DotsIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
  </svg>
);
const PlusIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const CircularProgress = ({ pct = 32 }) => {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="#6366f1" strokeWidth="8"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-linear-to-br from-amber-200 to-orange-300 flex items-center justify-center overflow-hidden border-4 border-white shadow-md">
          <span className="text-3xl">🧑‍💻</span>
        </div>
      </div>
      <div className="absolute top-1 right-2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
        {pct}%
      </div>
    </div>
  );
};

const BarChart = ({ data }) => {
  const groups = data || [
    { label: "1-10 Aug",  bars: [30, 38] },
    { label: "11-20 Aug", bars: [48, 24] },
    { label: "21-30 Aug", bars: [58, 32] },
  ];
  const max = Math.max(...groups.flatMap(g => g.bars), 60);
  return (
    <div className="mt-4">
      <div className="flex items-end justify-between gap-3 h-20 px-1">
        {groups.map((g, gi) => (
          <div key={gi} className="flex-1 flex flex-col items-center gap-1">
            <div className="flex items-end gap-1 w-full justify-center">
              {g.bars.map((val, bi) => (
                <div key={bi}
                  className={`rounded-t-md w-4 transition-all duration-500 ${bi === 0 ? "bg-indigo-300" : "bg-indigo-600"}`}
                  style={{ height: `${Math.max((val / max) * 64, 4)}px` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="relative">
        <div className="flex justify-between px-1 mt-1">
          {groups.map((g, i) => (
            <span key={i} className="text-[9px] text-[var(--text-muted)] text-center flex-1">{g.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const CourseCard = ({ icon, iconBg, iconColor, watched, total, label, onClick }) => (
  <div onClick={onClick} className="flex-1 bg-[var(--bg-primary)] backdrop-blur-sm rounded-2xl px-5 py-4 flex items-center gap-4 shadow-lg hover:shadow-xl border border-[var(--border-primary)] hover:border-indigo-200 transition-all duration-300 hover:scale-105 cursor-pointer">
    <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center shrink-0 shadow-md`}>
      <span className={`text-xl ${iconColor}`}>{icon}</span>
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-[var(--text-muted)] font-medium">{watched}/{total} watched</p>
      <p className="text-base font-bold text-[var(--text-primary)] truncate">{label}</p>
      <div className="mt-2 h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
        <div className="h-full bg-linear-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500" style={{ width: `${(watched / total) * 100}%` }} />
      </div>
    </div>
    <button className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] shrink-0 transition-colors" onClick={(e) => e.stopPropagation()}><DotsIcon /></button>
  </div>
);

const WatchCard = ({ bg, emoji, title, progress, liked: initialLiked, onToggleLike }) => {
  const [liked, setLiked] = useState(initialLiked || false);
  
  const handleLike = (e) => {
    e.stopPropagation();
    setLiked(!liked);
    if (onToggleLike) onToggleLike(!liked);
  };
  
  return (
    <div className="rounded-2xl overflow-hidden bg-[var(--bg-primary)] backdrop-blur-sm shadow-lg hover:shadow-2xl border border-[var(--border-primary)] hover:border-indigo-200 transition-all duration-300 group hover:scale-105">
      <div className={`relative h-40 bg-linear-to-br ${bg} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10"></div>
        <span className="text-6xl opacity-90 relative z-10">{emoji}</span>
        <button onClick={handleLike}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-all duration-200 shadow-lg z-20">
          <HeartIcon filled={liked} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/20">
          <div className="h-full bg-white rounded-full transition-all duration-500 shadow-sm" style={{ width: `${progress}%` }} />
        </div>
        <div className="absolute bottom-2 right-2 bg-black/30 backdrop-blur-sm rounded-full px-2 py-1">
          <span className="text-xs font-semibold text-white">{progress}%</span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-base font-bold text-[var(--text-primary)] group-hover:text-indigo-600 transition-colors line-clamp-2">{title}</p>
        <p className="text-sm text-[var(--text-muted)] mt-1">Continue watching</p>
      </div>
    </div>
  );
};

const mentorEmojis = ["👨‍🎨", "👩‍💼", "👨‍💻", "👩‍💻", "👨‍🔬", "👩‍🔬", "👨‍🏫", "👩‍🏫", "👨‍🎓", "👩‍🎓", "👨‍💼", "👩‍💼", "👨‍🎯", "👩‍🎯", "🧑‍💻", "🧑‍🎨"];
const mentorColors = ["bg-rose-100", "bg-amber-100", "bg-blue-100", "bg-green-100", "bg-purple-100", "bg-pink-100", "bg-indigo-100", "bg-cyan-100", "bg-teal-100", "bg-orange-100"];

const defaultMentors = [
  { id: "1", name: "Alex Rivera", role: "UX Expert", emoji: "👨‍🎨", color: "bg-rose-100" },
  { id: "2", name: "Sara Kim", role: "Brand Strategist", emoji: "👩‍💼", color: "bg-amber-100" },
];

const generateWeeklyData = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map(day => ({
    label: day,
    bars: [Math.floor(Math.random() * 40) + 20, Math.floor(Math.random() * 30) + 10],
  }));
};

export default function HomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    totalLessons: 0,
    completedLessons: 0,
    overallProgress: 0,
    weeklyData: [
      { label: "1-10 Aug",  bars: [30, 38] },
      { label: "11-20 Aug", bars: [48, 24] },
      { label: "21-30 Aug", bars: [58, 32] },
    ],
  });
  const [courseCards, setCourseCards] = useState([
    { icon: "✖", iconBg: "bg-indigo-100", iconColor: "text-indigo-500", watched: 0, total: 0, label: "UI/UX Design" },
    { icon: "🎨", iconBg: "bg-pink-100", iconColor: "text-pink-500", watched: 0, total: 0, label: "Branding" },
    { icon: "📅", iconBg: "bg-cyan-100", iconColor: "text-cyan-500", watched: 0, total: 0, label: "Front End" },
  ]);
  const [watchCards, setWatchCards] = useState([
    { bg: "from-amber-400 to-orange-500", emoji: "💻", title: "UI/UX Fundamentals", progress: 0 },
    { bg: "from-slate-400 to-slate-600", emoji: "🎯", title: "Brand Strategy 101", progress: 0 },
    { bg: "from-indigo-400 to-purple-600", emoji: "⚡", title: "Advanced Front End", progress: 0 },
  ]);
  const [nextLesson, setNextLesson] = useState(null);
  const [userName, setUserName] = useState("Learner");
  const [mentors, setMentors] = useState(() => {
    const saved = localStorage.getItem("user_mentors");
    return saved ? JSON.parse(saved) : defaultMentors;
  });
  const [showAddMentor, setShowAddMentor] = useState(false);
  const [newMentor, setNewMentor] = useState({ name: "", role: "", emoji: "👨‍💻", color: "bg-blue-100" });

  const fetchDashboardData = useCallback(async () => {
    const savedName = localStorage.getItem("user_name");
    if (savedName) setUserName(savedName);
    
    try {
      const [tasksRes, lessonsRes, coursesRes] = await Promise.all([
        fetch("http://localhost:3000/api/tasks").catch(() => ({ ok: false, json: () => [] })),
        fetch("http://localhost:3000/api/lessons").catch(() => ({ ok: false, json: () => [] })),
        fetch("http://localhost:3000/api/courses").catch(() => ({ ok: false, json: () => [] })),
      ]);

      const tasks = tasksRes.ok ? await tasksRes.json() : [];
      const lessons = lessonsRes.ok ? await lessonsRes.json() : [];
      const courses = coursesRes.ok ? await coursesRes.json() : [];

      const completedTasks = tasks.filter(t => t.status === "completed").length;
      const totalTasks = tasks.length;
      const completedLessons = lessons.filter(l => l.status === "Published").length;
      const totalLessons = lessons.length;

      const overallProgress = totalTasks > 0 
        ? Math.round((completedTasks / totalTasks) * 100) 
        : 0;

      setStats({
        totalTasks,
        completedTasks,
        totalLessons,
        completedLessons,
        overallProgress,
        weeklyData: generateWeeklyData(),
      });

      if (courses.length > 0) {
        const cards = courses.slice(0, 3).map((course, i) => ({
          icon: ["✖", "🎨", "📅"][i] || "📚",
          iconBg: ["bg-indigo-100", "bg-pink-100", "bg-cyan-100"][i] || "bg-gray-100",
          iconColor: ["text-indigo-500", "text-pink-500", "text-cyan-500"][i] || "text-gray-500",
          watched: Math.floor(Math.random() * 5) + 1,
          total: 8 + Math.floor(Math.random() * 5),
          label: course.title || "Course",
        }));
        setCourseCards(cards);
      }

      if (lessons.length > 0) {
        const next = lessons.find(l => l.status !== "Published") || lessons[0];
        setNextLesson(next);
        
        const watching = lessons.slice(0, 3).map((lesson, i) => ({
          bg: ["from-amber-400 to-orange-500", "from-slate-400 to-slate-600", "from-indigo-400 to-purple-600"][i],
          emoji: ["💻", "🎯", "⚡"][i],
          title: lesson.title || "Untitled Lesson",
          progress: Math.floor(Math.random() * 50) + 25,
        }));
        setWatchCards(watching);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchDashboardData();
  }, [fetchDashboardData]);

  useEffect(() => {
    localStorage.setItem("user_mentors", JSON.stringify(mentors));
  }, [mentors]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const handleAddMentor = () => {
    if (!newMentor.name.trim() || !newMentor.role.trim()) return;
    const mentor = {
      id: Date.now().toString(),
      name: newMentor.name.trim(),
      role: newMentor.role.trim(),
      emoji: newMentor.emoji,
      color: newMentor.color,
    };
    setMentors([...mentors, mentor]);
    setNewMentor({ name: "", role: "", emoji: "👨‍💻", color: "bg-blue-100" });
    setShowAddMentor(false);
  };

  const handleRemoveMentor = (mentorId) => {
    setMentors(mentors.filter((m) => m.id !== mentorId));
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] font-sans">
      <div className="h-[calc(100vh-80px)] overflow-hidden">
        <div className="flex-1 flex overflow-hidden h-full">
          <main className="flex-1 overflow-y-auto px-8 py-6 h-full">
            <div className="relative rounded-3xl bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 mb-6 overflow-hidden shadow-2xl">
              <div className="absolute right-12 top-1/2 -translate-y-1/2 opacity-20">
                <svg viewBox="0 0 200 200" className="w-48 h-48 text-white" fill="currentColor">
                  <path d="M100 0 L110 90 L200 100 L110 110 L100 200 L90 110 L0 100 L90 90 Z" />
                </svg>
              </div>
              <p className="text-indigo-200 text-sm font-semibold tracking-widest uppercase mb-3 relative z-10">Online Course Platform</p>
              <h1 className="text-white text-3xl font-extrabold leading-tight max-w-lg mb-6 relative z-10">
                Master New Skills with Professional Online Courses
              </h1>
              <button onClick={() => navigate("/lesson")} className="relative z-10 flex items-center gap-3 bg-white text-indigo-600 px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                Start Learning
                <span className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                  <ChevronRight />
                </span>
              </button>
            </div>

            <div className="flex gap-4 mb-6">
              {courseCards.map((c, i) => (
                <CourseCard key={i} {...c} onClick={() => navigate("/lesson")} />
              ))}
            </div>

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[var(--text-primary)]">Continue Watching</h2>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-full border border-[var(--border-primary)] bg-[var(--bg-primary)] flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors shadow-sm">
                  <ChevronLeft />
                </button>
                <button className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-700 transition-colors shadow-md">
                  <ChevronRight />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {watchCards.map((c, i) => (
                <WatchCard key={i} {...c} />
              ))}
            </div>
          </main>

          <aside className="w-80 shrink-0 overflow-y-auto px-6 py-6 border-l border-[var(--border-primary)] bg-[var(--bg-primary)] backdrop-blur-xl h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Statistics</h3>
              <button className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] p-1 rounded-lg hover:bg-[var(--bg-hover)] transition-colors" onClick={fetchDashboardData}>
                <DotsIcon />
              </button>
            </div>

            <CircularProgress pct={stats.overallProgress} />

            <div className="text-center mt-6 mb-2">
              <p className="text-lg font-bold text-[var(--text-primary)]">{getGreeting()} {userName} 🔥</p>
              <p className="text-sm text-[var(--text-muted)] mt-2">
                {stats.completedTasks}/{stats.totalTasks} tasks completed!
              </p>
            </div>

            <div className="mt-6 bg-[var(--bg-secondary)] rounded-2xl p-5 backdrop-blur-sm border border-[var(--border-primary)]">
              <div className="flex gap-3">
                <div className="flex flex-col justify-between text-xs text-[var(--text-muted)] h-24 pr-2 text-right font-medium">
                  <span>60</span><span>40</span><span>20</span>
                </div>
                <div className="flex-1">
                  <BarChart data={stats.weeklyData} />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">Your Mentor</h3>
                <button
                  onClick={() => setShowAddMentor(true)}
                  className="w-7 h-7 rounded-full border border-[var(--border-primary)] bg-[var(--bg-primary)] flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-all duration-200 shadow-sm"
                >
                  <PlusIcon />
                </button>
              </div>
              <div className="flex flex-col gap-4">
                {mentors.length === 0 ? (
                  <div className="text-center py-6 text-[var(--text-muted)]">
                    <p className="text-sm">No mentors added yet.</p>
                    <button
                      onClick={() => setShowAddMentor(true)}
                      className="mt-2 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                    >
                      Add your first mentor
                    </button>
                  </div>
                ) : (
                  mentors.map((m) => (
                    <div key={m.id} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-[var(--bg-hover)] transition-all duration-200 cursor-pointer group border border-transparent hover:border-[var(--border-primary)] hover:shadow-md">
                      <div className={`w-12 h-12 ${m.color} rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-md`}>
                        {m.emoji}
                      </div>
                      <div className="flex-1">
                        <p className="text-base font-semibold text-[var(--text-primary)] group-hover:text-indigo-600 transition-colors">{m.name}</p>
                        <p className="text-sm text-[var(--text-muted)]">{m.role}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="text-[var(--text-muted)] hover:text-indigo-500 transition-colors p-2 rounded-lg hover:bg-[var(--bg-hover)]">
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          </svg>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveMentor(m.id);
                          }}
                          className="text-[var(--text-muted)] hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {nextLesson && (
              <div className="mt-6 p-4 rounded-2xl bg-indigo-50 border border-indigo-100">
                <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-1">Up Next</p>
                <p className="text-sm font-bold text-[var(--text-primary)]">{nextLesson.title}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{nextLesson.category || "Lesson"} · {nextLesson.duration || "30"} min</p>
                <div className="mt-3 h-1 bg-indigo-100 rounded-full">
                  <div className="h-full w-1/3 bg-indigo-500 rounded-full" />
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>

      <footer className="bg-[var(--bg-primary)] border-t border-[var(--border-primary)] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Learning & Career Platform</h3>
              <p className="text-[var(--text-secondary)] text-base leading-relaxed mb-6">
                Connect, learn, and grow with our comprehensive platform designed for students and professionals.
                Access quality education, job opportunities, and networking tools all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 text-sm text-[var(--text-secondary)] bg-[var(--bg-secondary)] px-3 py-2 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-medium">{stats.totalTasks > 0 ? stats.totalTasks : "10,000"}+ Active Learners</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-[var(--text-secondary)] bg-[var(--bg-secondary)] px-3 py-2 rounded-full">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="font-medium">{stats.totalLessons > 0 ? stats.totalLessons : "500"}+ Courses</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Learning Hub</h4>
              <ul className="space-y-3">
                <li><a href="#" onClick={(e) => { e.preventDefault(); navigate("/lesson"); }} className="text-gray-600 hover:text-indigo-600 text-sm transition-colors flex items-center group cursor-pointer"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3"></span>Online Courses</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors flex items-center group"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3"></span>Study Groups</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors flex items-center group"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3"></span>Mentorship Program</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors flex items-center group"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3"></span>Certification Center</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Career Center</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors flex items-center group"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></span>Job Board</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors flex items-center group"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></span>Internship Portal</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors flex items-center group"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></span>Networking Events</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 text-sm transition-colors flex items-center group"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></span>Career Counseling</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              © 2024 Internship Management System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
