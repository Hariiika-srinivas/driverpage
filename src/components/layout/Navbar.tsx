import React, { useState } from 'react';
import { UserRole, NotificationItem } from '../../types';
import {
  Bus,
  MapPin,
  QrCode,
  Bell,
  Shield,
  Gauge,
  Sliders,
  Sun,
  Moon,
  Radio,
  User,
  CheckCheck,
  AlertTriangle,
  Play,
  Layers,
  ChevronDown,
} from 'lucide-react';

interface NavbarProps {
  currentRole: UserRole;
  currentUserName: string;
  onRoleChange: (role: UserRole) => void;
  currentPath: string;
  onNavigate: (path: string) => void;
  notifications: NotificationItem[];
  onMarkAllNotificationsRead: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  isSimulating: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  currentUserName,
  onRoleChange,
  currentPath,
  onNavigate,
  notifications,
  onMarkAllNotificationsRead,
  isDarkMode,
  onToggleDarkMode,
  isSimulating,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2.5 group text-left"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-600 group-hover:bg-blue-700 flex items-center justify-center text-white shadow-md shadow-blue-500/20 transition-all">
                <Bus className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                    CampusGo
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold uppercase tracking-wider">
                    Ballari
                  </span>
                </div>
                <p className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Never Miss Your Campus Bus Again.
                </p>
              </div>
            </button>
          </div>

          {/* Center Navigation Links for active role */}
          <nav className="hidden md:flex items-center gap-1">
            {currentRole === 'student' && (
              <>
                <button
                  onClick={() => onNavigate('/student/dashboard')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/student/dashboard'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Live Commute
                </button>
                <button
                  onClick={() => onNavigate('/student/routes')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/student/routes'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Routes & Fleet
                </button>
                <button
                  onClick={() => onNavigate('/student/pass')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/student/pass'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Digital Pass
                </button>
                <button
                  onClick={() => onNavigate('/student/feedback')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/student/feedback'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Feedback
                </button>
              </>
            )}

            {currentRole === 'driver' && (
              <>
                <button
                  onClick={() => onNavigate('/driver/dashboard')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/driver/dashboard'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Driver Cockpit
                </button>
                <button
                  onClick={() => onNavigate('/driver/scanner')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/driver/scanner'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  QR Pass Scanner
                </button>
              </>
            )}

            {currentRole === 'admin' && (
              <>
                <button
                  onClick={() => onNavigate('/admin/dashboard')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/admin/dashboard'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Operations Hub
                </button>
                <button
                  onClick={() => onNavigate('/admin/demo')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    currentPath === '/admin/demo'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 text-amber-400" />
                  Simulator
                </button>
                <button
                  onClick={() => onNavigate('/admin/buses')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/admin/buses'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Fleet CRUD
                </button>
                <button
                  onClick={() => onNavigate('/admin/analytics')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentPath === '/admin/analytics'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Analytics
                </button>
              </>
            )}
          </nav>

          {/* Right Action Icons & Role Switcher */}
          <div className="flex items-center gap-2.5">
            {/* Live Realtime Status Pill */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>LIVE</span>
            </div>

            {/* Quick Demo Role Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <span className="capitalize">{currentRole} Mode</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50">
                  <span className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1 block">
                    Switch Hackathon Role
                  </span>
                  <button
                    onClick={() => {
                      onRoleChange('student');
                      setShowRoleMenu(false);
                      onNavigate('/student/dashboard');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                      currentRole === 'student'
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>🧑‍🎓 Student (Rahul Sharma)</span>
                  </button>

                  <button
                    onClick={() => {
                      onRoleChange('driver');
                      setShowRoleMenu(false);
                      onNavigate('/driver/dashboard');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                      currentRole === 'driver'
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>🚍 Driver (Ramesh Kumar)</span>
                  </button>

                  <button
                    onClick={() => {
                      onRoleChange('admin');
                      setShowRoleMenu(false);
                      onNavigate('/admin/dashboard');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                      currentRole === 'admin'
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>🛠️ Transit Ops Admin</span>
                  </button>
                </div>
              )}
            </div>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[9px] font-black flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 p-4 z-50 max-h-[420px] overflow-y-auto">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-blue-600" />
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Live Notifications ({unreadCount} new)
                      </h4>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={onMarkAllNotificationsRead}
                        className="text-[11px] text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        Mark Read
                      </button>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-6">
                        No notifications yet.
                      </p>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-3 rounded-xl border text-xs transition-all ${
                            notif.read
                              ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-75'
                              : notif.type === 'EMERGENCY'
                              ? 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200 font-semibold'
                              : notif.type === 'APPROACHING'
                              ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 font-semibold'
                              : 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="font-bold">{notif.title}</span>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {new Date(notif.timestamp).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                            {notif.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              title="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
