import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../components/ThemeProvider";

function Inbox() {
  useTheme();
  const [activeTab, setActiveTab] = useState("messages");
  const [searchTerm, setSearchTerm] = useState("");
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("inbox_messages");
    return saved ? JSON.parse(saved) : [
      { id: 1, from: "Prof. Sarah Johnson", to: "You", subject: "Question about React assignment", preview: "Hi, I have a question about the component lifecycle methods...", timestamp: "2 hours ago", unread: true, avatar: "👩‍🏫" },
      { id: 2, from: "You", to: "Prof. Sarah Johnson", subject: "Re: Question about React assignment", preview: "Sure, I'd be happy to help!", timestamp: "1 hour ago", unread: false, avatar: "👨‍💻" },
      { id: 3, from: "Mike Chen", to: "You", subject: "Study group for final exam", preview: "Hey, are you interested in joining our study group?", timestamp: "3 hours ago", unread: true, avatar: "👨‍🎓" },
    ];
  });
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("inbox_notifications");
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "New lesson added", message: "Advanced React Hooks has been added", timestamp: "1 day ago", icon: "📚", unread: true },
      { id: 2, title: "Assignment graded", message: "Your JavaScript assignment: 95/100", timestamp: "2 days ago", icon: "📊", unread: false },
      { id: 3, title: "Assignment due soon", message: "React Project due in 3 days", timestamp: "5 hours ago", icon: "⏰", unread: true },
    ];
  });
  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem("inbox_announcements");
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Welcome to the Internship Program!", content: "We're excited to have you join our program.", author: "Program Coordinator", timestamp: "1 week ago", priority: "high" },
      { id: 2, title: "Mid-term Assessment Schedule", content: "Mid-term assessments begin next Monday.", author: "Academic Office", timestamp: "3 days ago", priority: "medium" },
      { id: 3, title: "Holiday Notice", content: "Platform maintenance Sunday 2-4 AM.", author: "Technical Support", timestamp: "1 day ago", priority: "low" },
    ];
  });
  const [showCompose, setShowCompose] = useState(false);
  const [newMessage, setNewMessage] = useState({ to: "", subject: "", content: "" });

  useEffect(() => {
    localStorage.setItem("inbox_messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("inbox_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("inbox_announcements", JSON.stringify(announcements));
  }, [announcements]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    const message = {
      id: Date.now(),
      from: "You",
      to: newMessage.to,
      subject: newMessage.subject,
      preview: newMessage.content.substring(0, 50) + "...",
      timestamp: "Just now",
      unread: false,
      avatar: "👨‍💻",
    };
    setMessages([message, ...messages]);
    setNewMessage({ to: "", subject: "", content: "" });
    setShowCompose(false);
  };

  const handleMarkAsRead = (type, id) => {
    if (type === "messages") {
      setMessages(messages.map(m => m.id === id ? { ...m, unread: false } : m));
    } else if (type === "notifications") {
      setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
    }
  };

  const handleDelete = (type, id) => {
    if (type === "messages") setMessages(messages.filter(m => m.id !== id));
    else if (type === "notifications") setNotifications(notifications.filter(n => n.id !== id));
    else if (type === "announcements") setAnnouncements(announcements.filter(a => a.id !== id));
  };

  const filteredMessages = messages.filter(m =>
    m.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredNotifications = notifications.filter(n =>
    n.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAnnouncements = announcements.filter(a =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const unreadCount = messages.filter(m => m.unread).length;
  const unreadNotifications = notifications.filter(n => n.unread).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-indigo-600 font-semibold">Inbox</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">Messages and notifications</h1>
        </div>

        <div className="flex space-x-2 mb-8 bg-slate-100 dark:bg-gray-800 p-2 rounded-2xl shadow-inner">
          <button onClick={() => { setActiveTab("messages"); setSearchTerm(""); }}
            className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${activeTab === "messages" ? "bg-white text-indigo-700 shadow-md" : "text-slate-600 hover:bg-white/50"}`}>
            💬 Messages {unreadCount > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{unreadCount}</span>}
          </button>
          <button onClick={() => { setActiveTab("notifications"); setSearchTerm(""); }}
            className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${activeTab === "notifications" ? "bg-white text-indigo-700 shadow-md" : "text-slate-600 hover:bg-white/50"}`}>
            🔔 Notifications {unreadNotifications > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{unreadNotifications}</span>}
          </button>
          <button onClick={() => { setActiveTab("announcements"); setSearchTerm(""); }}
            className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition-all ${activeTab === "announcements" ? "bg-white text-indigo-700 shadow-md" : "text-slate-600 hover:bg-white/50"}`}>
            📢 Announcements
          </button>
        </div>

        <div className="mb-8">
          <input type="text" placeholder={`Search ${activeTab}...`} value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full max-w-md mx-auto pl-12 pr-4 py-4 border-0 rounded-2xl bg-white shadow-lg placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-100 text-sm" />
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
          {activeTab === "messages" && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Messages</h2>
                  <p className="text-slate-600">Chat with teachers and classmates</p>
                </div>
                <button onClick={() => setShowCompose(!showCompose)}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 font-semibold">
                  ✉️ {showCompose ? "Cancel" : "New Message"}
                </button>
              </div>

              {showCompose && (
                <form onSubmit={handleSendMessage} className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="space-y-4">
                    <input type="text" value={newMessage.to} onChange={(e) => setNewMessage({...newMessage, to: e.target.value})}
                      placeholder="To" className="w-full px-4 py-3 border border-slate-300 rounded-xl" required />
                    <input type="text" value={newMessage.subject} onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
                      placeholder="Subject" className="w-full px-4 py-3 border border-slate-300 rounded-xl" required />
                    <textarea value={newMessage.content} onChange={(e) => setNewMessage({...newMessage, content: e.target.value})}
                      placeholder="Message" rows="4" className="w-full px-4 py-3 border border-slate-300 rounded-xl" required />
                    <button type="submit" className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700">Send</button>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                {filteredMessages.map((message) => (
                  <div key={message.id} onClick={() => handleMarkAsRead("messages", message.id)}
                    className={`group flex items-start space-x-4 p-6 rounded-2xl border cursor-pointer transition-all hover:scale-[1.02] ${message.unread ? "bg-indigo-50 border-indigo-200" : "bg-slate-50 border-slate-200"}`}>
                    <div className="w-14 h-14 rounded-2xl bg-indigo-400 to-purple-500 flex items-center justify-center text-2xl">{message.avatar}</div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <p className="font-bold text-slate-900">{message.from} → {message.to}</p>
                        <span className="text-sm text-slate-500">{message.timestamp}</span>
                      </div>
                      <p className="font-semibold text-slate-800">{message.subject}</p>
                      <p className="text-slate-600 text-sm">{message.preview}</p>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); handleDelete("messages", message.id); }} className="text-slate-400 hover:text-red-500">✕</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Notifications</h2>
              <div className="space-y-4">
                {filteredNotifications.map((notification) => (
                  <div key={notification.id} onClick={() => handleMarkAsRead("notifications", notification.id)}
                    className={`group flex items-start space-x-4 p-6 rounded-2xl border cursor-pointer transition-all ${notification.unread ? "bg-blue-50 border-blue-200" : "bg-slate-50 border-slate-200"}`}>
                    <div className="w-14 h-14 rounded-2xl bg-blue-400 flex items-center justify-center text-2xl">{notification.icon}</div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <p className="font-bold text-slate-900">{notification.title}</p>
                        <span className="text-sm text-slate-500">{notification.timestamp}</span>
                      </div>
                      <p className="text-slate-700">{notification.message}</p>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); handleDelete("notifications", notification.id); }} className="text-slate-400 hover:text-red-500">✕</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "announcements" && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Announcements</h2>
              <div className="space-y-6">
                {filteredAnnouncements.map((announcement) => (
                  <div key={announcement.id}
                    className={`p-8 rounded-3xl border-2 ${announcement.priority === "high" ? "bg-red-50 border-red-200" : announcement.priority === "medium" ? "bg-yellow-50 border-yellow-200" : "bg-slate-50 border-slate-200"}`}>
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-slate-900">{announcement.title}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${announcement.priority === "high" ? "bg-red-500 text-white" : announcement.priority === "medium" ? "bg-yellow-500 text-white" : "bg-slate-500 text-white"}`}>{announcement.priority.toUpperCase()}</span>
                        <button onClick={() => handleDelete("announcements", announcement.id)} className="text-slate-400 hover:text-red-500">✕</button>
                      </div>
                    </div>
                    <p className="text-slate-700 mb-6">{announcement.content}</p>
                    <div className="flex justify-between pt-4 border-t border-slate-200">
                      <span className="text-slate-600 font-medium">By {announcement.author}</span>
                      <span className="text-slate-500 text-sm">{announcement.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="inline-flex items-center px-8 py-4 bg-slate-600 text-white font-semibold rounded-2xl hover:bg-slate-700">← Back to Dashboard</Link>
        </div>
      </div>
    </div>
  );
}

export default Inbox;
