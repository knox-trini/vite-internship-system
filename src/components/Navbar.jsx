import { Bell, Mail, MessageSquare, User, Search, X, Sun, Moon } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

const NavBar = () => {
  useAuth();
  const { toggleTheme, isDark } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "New lesson available",
      message: "Advanced React Hooks lesson has been added",
      time: "2 min ago",
      unread: true,
    },
    {
      id: 2,
      title: "Assignment due soon",
      message: "JavaScript project due in 3 days",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      title: "Mentor feedback",
      message: "Your recent submission has been reviewed",
      time: "2 hours ago",
      unread: false,
    },
  ];

  const messages = [
    {
      id: 1,
      from: "Prof. Sarah Johnson",
      message: "Great work on your assignment! Keep it up.",
      time: "5 min ago",
      unread: true,
    },
    {
      id: 2,
      from: "Mike Chen",
      message: "Are you available for a study session tomorrow?",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      from: "Alex Rivera",
      message: "Check out the new design resources I shared",
      time: "3 hours ago",
      unread: false,
    },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      console.log("Searching for:", searchTerm);
      // Here you would implement the search functionality
      // For now, we'll just log it
    }
  };

  return (
    <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4 sticky top-0 z-50 shadow-sm">
      <nav className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md relative">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400 dark:text-gray-500" />
            </div>
            <input
              type="text"
              placeholder="Search courses, lessons, or people..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 border border-[var(--border-primary)] rounded-full bg-[var(--bg-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-[var(--accent-primary)] text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all duration-200"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={() => {
              console.log('Theme toggle button clicked');
              toggleTheme();
            }}
            className="relative p-2.5 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)] transition-all duration-200 group shadow-sm hover:shadow-md"
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              <Sun className={`absolute h-5 w-5 text-amber-500 transition-all duration-300 ${isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
              <Moon className={`absolute h-5 w-5 text-slate-600 dark:text-slate-300 transition-all duration-300 ${isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} />
            </div>
          </button>

          {/* Messages Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowMessages(!showMessages);
                setShowNotifications(false);
              }}
              className="relative p-2.5 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)] transition-all duration-200 group shadow-sm hover:shadow-md"
            >
              <Mail className="h-4 w-4 text-gray-600 group-hover:text-indigo-600 dark:text-gray-400 dark:group-hover:text-indigo-400" />
              {messages.filter(m => m.unread).length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {messages.filter(m => m.unread).length}
                </span>
              )}
            </button>

            {showMessages && (
              <div className="absolute right-0 mt-3 w-80 bg-[var(--bg-primary)] rounded-2xl shadow-xl border border-[var(--border-primary)] py-3 z-50">
                <div className="px-4 py-3 border-b border-[var(--border-secondary)]">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">Messages</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {messages.map((message) => (
                    <div key={message.id} className="px-4 py-3 hover:bg-[var(--bg-hover)] cursor-pointer border-b border-[var(--border-secondary)] last:border-b-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--text-primary)] truncate">{message.from}</p>
                          <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">{message.message}</p>
                          <p className="text-xs text-[var(--text-muted)] mt-1">{message.time}</p>
                        </div>
                        {message.unread && (
                          <div className="w-2 h-2 bg-indigo-500 rounded-full shrink-0 mt-2"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-[var(--border-secondary)]">
                  <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                    View all messages
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowMessages(false);
              }}
              className="relative p-2.5 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)] transition-all duration-200 group shadow-sm hover:shadow-md"
            >
              <Bell className="h-4 w-4 text-gray-600 group-hover:text-indigo-600 dark:text-gray-400 dark:group-hover:text-indigo-400" />
              {notifications.filter(n => n.unread).length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {notifications.filter(n => n.unread).length}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-[var(--bg-primary)] rounded-2xl shadow-xl border border-[var(--border-primary)] py-3 z-50 backdrop-blur-xl">
                <div className="px-4 py-3 border-b border-[var(--border-secondary)]">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="px-4 py-3 hover:bg-[var(--bg-hover)] cursor-pointer border-b border-[var(--border-secondary)] last:border-b-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--text-primary)]">{notification.title}</p>
                          <p className="text-xs text-[var(--text-secondary)] mt-1">{notification.message}</p>
                          <p className="text-xs text-[var(--text-muted)] mt-1">{notification.time}</p>
                        </div>
                        {notification.unread && (
                          <div className="w-2 h-2 bg-indigo-500 rounded-full shrink-0 mt-2"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-[var(--border-secondary)]">
                  <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-linear-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
            U
          </div>
          <span className="text-sm font-medium text-[var(--text-primary)] hidden sm:block">User</span>
        </div>
      </nav>

      {/* Overlay for closing dropdowns */}
      {(showNotifications || showMessages) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowNotifications(false);
            setShowMessages(false);
          }}
        />
      )}
    </header>
  );
};

export default NavBar;