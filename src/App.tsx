import React, { useState, useEffect, useCallback } from 'react';
import { store } from './services/store';
import { AppState, UserRole } from './types';
import { Navbar } from './components/layout/Navbar';
import { LandingPage } from './views/landing/LandingPage';
import { StudentDashboard } from './views/student/StudentDashboard';
import { StudentPassView } from './views/student/StudentPassView';
import { StudentFeedbackView } from './views/student/StudentFeedbackView';
import { StudentRoutesView } from './views/student/StudentRoutesView';
import { StudentLoginView } from './views/student/StudentLoginView';
import { DriverDashboard } from './views/driver/DriverDashboard';
import { DriverScannerView } from './views/scanner/DriverScannerView';
import { DriverLoginView } from './views/driver/DriverLoginView';
import { AdminDashboard } from './views/admin/AdminDashboard';
import { AdminLoginView } from './views/admin/AdminLoginView';
import { DemoSimulator } from './views/admin/DemoSimulator';
import { FleetManagement } from './views/admin/FleetManagement';
import { AnalyticsDashboard } from './views/admin/AnalyticsDashboard';
import { Bus, MapPin, ShieldCheck, Heart, Sparkles, Navigation } from 'lucide-react';

export default function App() {
  const [appState, setAppState] = useState<AppState>(store.getState());
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.pathname && window.location.pathname !== '/') {
      return window.location.pathname;
    }
    return '/';
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('campusgo_theme') === 'dark';
  });

  // Subscribe to central reactive store
  useEffect(() => {
    const unsubscribe = store.subscribe((newState) => {
      setAppState({ ...newState });
    });
    return () => unsubscribe();
  }, []);

  // Listen to popstate for browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname) {
        setCurrentPath(window.location.pathname);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync Dark Mode class on document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('campusgo_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('campusgo_theme', 'light');
    }
  }, [isDarkMode]);

  // Handle URL changes & internal navigation
  const handleNavigate = useCallback((path: string) => {
    setCurrentPath(path);
    try {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
    } catch (e) {
      // Safe fallback in restrictive iframe contexts
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRoleChange = (role: UserRole) => {
    store.switchRole(role);
    if (role === 'student') handleNavigate('/student/dashboard');
    else if (role === 'driver') handleNavigate('/driver/dashboard');
    else if (role === 'admin') handleNavigate('/admin/dashboard');
  };

  const handleSelectStop = (stopId: string) => {
    store.setSelectedStop(stopId);
  };

  const handleSelectBus = (busId: string) => {
    store.setSelectedBus(busId);
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleMarkAllNotificationsRead = () => {
    store.markAllNotificationsRead();
  };

  // Determine if on isolated login views to render specialized header
  const isLoginView =
    currentPath === '/student/login' ||
    currentPath === '/driver/login' ||
    currentPath === '/admin/login';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Universal Top Navigation */}
      <Navbar
        currentRole={appState.currentRole}
        currentUserName={appState.currentUser.name}
        onRoleChange={handleRoleChange}
        currentPath={currentPath}
        onNavigate={handleNavigate}
        notifications={appState.notifications}
        onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        isSimulating={appState.isSimulationRunning}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {/* Landing Page */}
        {currentPath === '/' && (
          <LandingPage
            onNavigate={handleNavigate}
            onSelectRole={handleRoleChange}
          />
        )}

        {/* Dedicated Login Portals */}
        {currentPath === '/student/login' && (
          <StudentLoginView
            onLoginSuccess={() => store.switchRole('student')}
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/driver/login' && (
          <DriverLoginView
            onLoginSuccess={() => store.switchRole('driver')}
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/admin/login' && (
          <AdminLoginView
            onLoginSuccess={() => store.switchRole('admin')}
            onNavigate={handleNavigate}
          />
        )}

        {/* Student Views */}
        {(currentPath === '/student' || currentPath === '/student/dashboard') && (
          <StudentDashboard
            currentUser={appState.currentUser}
            buses={appState.buses}
            stops={appState.stops}
            routes={appState.routes}
            selectedStopId={appState.selectedStopId}
            selectedBusId={appState.selectedBusId}
            onSelectStop={handleSelectStop}
            onSelectBus={handleSelectBus}
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
          />
        )}

        {currentPath === '/student/pass' && (
          <StudentPassView
            currentUser={appState.currentUser}
            stops={appState.stops}
            routes={appState.routes}
            passes={appState.passes}
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/student/feedback' && (
          <StudentFeedbackView
            currentUser={appState.currentUser}
            buses={appState.buses}
          />
        )}

        {currentPath === '/student/routes' && (
          <StudentRoutesView
            routes={appState.routes}
            stops={appState.stops}
            buses={appState.buses}
            onSelectBus={handleSelectBus}
            onNavigate={handleNavigate}
          />
        )}

        {/* Driver Views */}
        {(currentPath === '/driver' || currentPath === '/driver/dashboard') && (
          <DriverDashboard
            currentUser={appState.currentUser}
            buses={appState.buses}
            stops={appState.stops}
            routes={appState.routes}
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/driver/scanner' && (
          <DriverScannerView
            currentUser={appState.currentUser}
            buses={appState.buses}
            onNavigate={handleNavigate}
          />
        )}

        {/* Admin Views */}
        {(currentPath === '/admin' || currentPath === '/admin/dashboard') && (
          <AdminDashboard
            buses={appState.buses}
            stops={appState.stops}
            routes={appState.routes}
            emergencyAlerts={appState.emergencyAlerts}
            announcements={appState.announcements}
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
          />
        )}

        {currentPath === '/admin/demo' && (
          <DemoSimulator
            buses={appState.buses}
            stops={appState.stops}
            routes={appState.routes}
            isSimulationRunning={appState.isSimulationRunning}
            simulationSpeed={appState.simulationSpeed}
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/admin/buses' && (
          <FleetManagement
            buses={appState.buses}
            stops={appState.stops}
            routes={appState.routes}
            users={appState.users}
          />
        )}

        {currentPath === '/admin/analytics' && (
          <AnalyticsDashboard />
        )}
      </main>

      {/* Modern Transit Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-[10px]">
              <Bus className="w-3.5 h-3.5" />
            </div>
            <span className="font-extrabold text-slate-900 dark:text-white">
              CampusGo Ballari
            </span>
            <span>· Never Miss Your Campus Bus Again</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[11px] font-semibold">
            <button onClick={() => handleNavigate('/student/login')} className="hover:text-blue-600 transition-all">
              Student Login
            </button>
            <button onClick={() => handleNavigate('/student/dashboard')} className="hover:text-blue-600 transition-all">
              Student Commute
            </button>
            <button onClick={() => handleNavigate('/driver/login')} className="hover:text-blue-600 transition-all">
              Driver Login
            </button>
            <button onClick={() => handleNavigate('/driver/dashboard')} className="hover:text-blue-600 transition-all">
              Driver Cockpit
            </button>
            <button onClick={() => handleNavigate('/admin/login')} className="hover:text-blue-600 transition-all">
              Admin Ops
            </button>
            <button onClick={() => handleNavigate('/admin/demo')} className="hover:text-blue-600 transition-all text-amber-500 font-bold">
              Simulator
            </button>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span>Ballari, Karnataka · Supabase Realtime Sync</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
