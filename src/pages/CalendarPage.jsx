import React, { useState, useEffect } from "react";

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    time: "12:00",
    type: "homework",
    course: "",
    priority: "medium",
    duration: "60",
    instructor: "",
  });

  const [deadlines, setDeadlines] = useState(() => {
    const saved = localStorage.getItem("calendar_deadlines");
    return saved ? JSON.parse(saved) : [];
  });

  const [schedules, setSchedules] = useState(() => {
    const saved = localStorage.getItem("calendar_schedules");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("calendar_deadlines", JSON.stringify(deadlines));
  }, [deadlines]);

  useEffect(() => {
    localStorage.setItem("calendar_schedules", JSON.stringify(schedules));
  }, [schedules]);

  const handleAddEvent = (e) => {
    e.preventDefault();
    const eventData = {
      id: Date.now(),
      ...newEvent,
    };

    if (["homework", "quiz", "assignment", "project"].includes(newEvent.type)) {
      setDeadlines([...deadlines, eventData]);
    } else {
      setSchedules([...schedules, eventData]);
    }

    setNewEvent({
      title: "",
      date: "",
      time: "12:00",
      type: "homework",
      course: "",
      priority: "medium",
      duration: "60",
      instructor: "",
    });
    setShowAddForm(false);
  };

  const handleDeleteEvent = (id, type) => {
    if (type === "deadline") {
      setDeadlines(deadlines.filter(d => d.id !== id));
    } else {
      setSchedules(schedules.filter(s => s.id !== id));
    }
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    return days;
  };

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const hasEvents = (date) => {
    const dateStr = formatDate(date);
    return deadlines.some(d => d.date === dateStr) || schedules.some(s => s.date === dateStr);
  };

  const getEventsForDate = (date) => {
    const dateStr = formatDate(date);
    const dayDeadlines = deadlines.filter(d => d.date === dateStr);
    const daySchedules = schedules.filter(s => s.date === dateStr);
    return [...dayDeadlines, ...daySchedules];
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "bg-red-500";
      case "medium": return "bg-yellow-500";
      case "low": return "bg-blue-500";
      default: return "bg-gray-500";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "homework": return "📝";
      case "quiz": return "🧠";
      case "assignment": return "📋";
      case "project": return "🚀";
      case "session": return "🎥";
      case "office-hours": return "💬";
      case "study": return "👥";
      default: return "📅";
    }
  };

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const selectedDateEvents = getEventsForDate(selectedDate);

  const upcomingDeadlines = deadlines
    .filter(d => new Date(d.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-indigo-600 font-semibold">Calendar</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">Deadlines & schedules</h1>
          <p className="mt-2 text-sm text-slate-500">
            Stay organized with your assignment deadlines and scheduled sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  {currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => navigateMonth(-1)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setCurrentDate(new Date())}
                    className="px-3 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Today
                  </button>
                  <button
                    onClick={() => navigateMonth(1)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                  <div key={day} className="p-2 text-center text-sm font-medium text-slate-500">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {getDaysInMonth(currentDate).map((date, index) => (
                  <div
                    key={index}
                    className={`min-h-20 p-2 border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors ${
                      date ? (isToday(date) ? "bg-indigo-50 border-indigo-300" : "") : ""
                    } ${date && isSelected(date) ? "ring-2 ring-indigo-500" : ""}`}
                    onClick={() => date && setSelectedDate(date)}
                  >
                    {date && (
                      <>
                        <div className={`text-sm font-medium mb-1 ${isToday(date) ? "text-indigo-600" : "text-slate-900"}`}>
                          {date.getDate()}
                        </div>
                        <div className="space-y-1">
                          {hasEvents(date) && (
                            <div className="flex flex-wrap gap-1">
                              {deadlines.filter(d => d.date === formatDate(date)).slice(0, 2).map(deadline => (
                                <div
                                  key={deadline.id}
                                  className={`w-2 h-2 rounded-full ${getPriorityColor(deadline.priority)}`}
                                  title={deadline.title}
                                />
                              ))}
                              {schedules.filter(s => s.date === formatDate(date)).slice(0, 2).map(schedule => (
                                <div
                                  key={schedule.id}
                                  className="w-2 h-2 rounded-full bg-blue-500"
                                  title={schedule.title}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium"
                >
                  {showAddForm ? "Cancel" : "+ Add Event"}
                </button>
              </div>

              {showAddForm && (
                <form onSubmit={handleAddEvent} className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Add New Event</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={newEvent.title}
                        onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        placeholder="Event title"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                      <input
                        type="date"
                        value={newEvent.date}
                        onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                      <input
                        type="time"
                        value={newEvent.time}
                        onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                      <select
                        value={newEvent.type}
                        onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      >
                        <option value="homework">Homework</option>
                        <option value="quiz">Quiz</option>
                        <option value="assignment">Assignment</option>
                        <option value="project">Project</option>
                        <option value="session">Session</option>
                        <option value="office-hours">Office Hours</option>
                        <option value="study">Study</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Course</label>
                      <input
                        type="text"
                        value={newEvent.course}
                        onChange={(e) => setNewEvent({ ...newEvent, course: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        placeholder="Course name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
                      <select
                        value={newEvent.priority}
                        onChange={(e) => setNewEvent({ ...newEvent, priority: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-4 flex space-x-4">
                    <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                      Add Event
                    </button>
                    <button type="button" onClick={() => setShowAddForm(false)} className="bg-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-400">
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                {selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </h3>

              {selectedDateEvents.length === 0 ? (
                <p className="text-slate-500 text-sm">No events scheduled for this date.</p>
              ) : (
                <div className="space-y-3">
                  {selectedDateEvents.map(event => (
                    <div key={event.id} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                      <div className="text-lg">{getTypeIcon(event.type)}</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-slate-900 text-sm">{event.title}</h4>
                        <p className="text-slate-500 text-xs">{event.time} • {event.duration || "All day"} min</p>
                        {event.course && <p className="text-slate-500 text-xs">{event.course}</p>}
                        {event.instructor && <p className="text-slate-500 text-xs">by {event.instructor}</p>}
                      </div>
                      {event.priority && (
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(event.priority)} mt-1`} />
                      )}
                      <button
                        onClick={() => handleDeleteEvent(event.id, event.date ? "deadline" : "schedule")}
                        className="text-red-500 hover:text-red-700 text-xs"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Upcoming Deadlines</h3>
              {upcomingDeadlines.length === 0 ? (
                <p className="text-slate-500 text-sm">No upcoming deadlines.</p>
              ) : (
                <div className="space-y-3">
                  {upcomingDeadlines.map(deadline => (
                    <div key={deadline.id} className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor(deadline.priority)}`} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 text-sm truncate">{deadline.title}</p>
                        <p className="text-slate-500 text-xs">
                          {new Date(deadline.date).toLocaleDateString()} at {deadline.time}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteEvent(deadline.id, "deadline")}
                        className="text-red-500 hover:text-red-700 text-xs"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
