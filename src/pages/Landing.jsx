import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Target, Zap, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export const Landing = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="px-6 py-4 flex justify-between items-center border-b border-border">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold font-heading">HabitFlow</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2 text-muted-foreground hover:text-foreground transition-colors mr-2">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <Link to="/login" className="px-4 py-2 hover:text-primary transition-colors">Log In</Link>
          <Link to="/register" className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">Sign Up</Link>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Build better habits, <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">
              effortlessly.
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            HabitFlow is not just another tracker. We use behavioral insights to help you build out lasting habits, giving you the analytics you need to stay on track.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="px-8 py-3 text-lg bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
              Start Free Trial
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl"
        >
          <div className="p-6 bg-card rounded-2xl border border-border shadow-sm text-left">
             <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-semibold mb-2">Set Clear Goals</h3>
             <p className="text-muted-foreground">Define what success looks like and customize exactly how you want to track it.</p>
          </div>
          <div className="p-6 bg-card rounded-2xl border border-border shadow-sm text-left">
             <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-semibold mb-2">Maintain Streaks</h3>
             <p className="text-muted-foreground">Log your completions daily and build out powerful momentum you won't want to break.</p>
          </div>
          <div className="p-6 bg-card rounded-2xl border border-border shadow-sm text-left">
             <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl flex items-center justify-center mb-4">
                <Activity className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-semibold mb-2">Detailed Analytics</h3>
             <p className="text-muted-foreground">Review your weekly and monthly progress to discover what truly impacts your routine.</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
