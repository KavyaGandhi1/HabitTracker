import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, BarChart2, LogOut, CheckSquare, Menu, X, Plus, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export const AppLayout = ({ children, onAddHabit }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout, currentUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error(error);
    }
  };

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/analytics', label: 'Analytics', icon: BarChart2 }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row text-foreground">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card z-20">
        <div className="flex items-center gap-2 font-bold text-lg">
          <CheckSquare className="text-primary h-5 w-5" />
          <span>HabitFlow</span>
        </div>
        <button onClick={() => setSidebarOpen(true)} className="p-2 text-muted-foreground hover:text-foreground">
          <Menu />
        </button>
      </header>

      {/* Sidebar Overlay (Mobile) */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-card border-r border-border z-40 transform transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:flex flex-col`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl">
            <CheckSquare className="text-primary h-6 w-6" />
            <span>HabitFlow</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden p-1 text-muted-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-2">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${active ? 'bg-primary text-primary-foreground font-medium' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'}`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-border space-y-3">
          {onAddHabit && (
            <button 
              onClick={() => {
                onAddHabit();
                setSidebarOpen(false);
              }} 
              className="w-full flex items-center justify-center gap-2 py-3 bg-primary/10 text-primary rounded-xl font-medium hover:bg-primary/20 transition-colors"
            >
              <Plus className="h-5 w-5" />
              New Habit
            </button>
          )}

          <button 
            onClick={toggleTheme}
            className="w-full flex items-center justify-center gap-2 py-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-xl transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>

          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-xl transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
          <div className="text-center text-xs text-muted-foreground truncate px-2">
            {currentUser?.email}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto">
        {children}
      </main>
    </div>
  );
};
