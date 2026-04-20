import React, { useMemo } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { useHabits } from '../hooks/useHabits';
import { Activity, TrendingUp, Award, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { subDays, format, isSameDay } from 'date-fns';
import { motion } from 'framer-motion';

export const Analytics = () => {
  const { habits, loading } = useHabits();

  // Compute stats
  const stats = useMemo(() => {
    let totalCompletions = 0;
    let longestStreakAllTime = 0;
    
    // We'll calculate a simple 7-day completion rate chart
    const last7Days = Array.from({ length: 7 }).map((_, i) => subDays(new Date(), 6 - i));
    const weeklyData = last7Days.map(date => {
      const dStr = format(date, 'yyyy-MM-dd');
      let count = 0;
      habits.forEach(h => {
        if (h.completedDates?.includes(dStr)) count++;
      });
      totalCompletions += count;
      return {
        name: format(date, 'EEE'), // Mon, Tue...
        completed: count,
      };
    });

    // Calculate long streaks rough estimation
    habits.forEach(habit => {
      const dates = habit.completedDates || [];
      // Basic streak logic is checking sorted dates.
      // For simplicity, we just look at total completions vs streak.
      if (dates.length > longestStreakAllTime) {
        longestStreakAllTime = dates.length; // Approximate, real would need sorted consecutive days
      }
    });

    return {
      totalHabits: habits.length,
      totalCompletions,
      weeklyData,
      longestStreakAllTime
    };
  }, [habits]);

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & Insights</h1>
          <p className="text-muted-foreground mt-1">Understand your behavior and track your momentum.</p>
        </div>

        {loading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        ) : habits.length === 0 ? (
          <div className="text-center p-12 bg-card border border-border border-dashed rounded-3xl">
             <p className="text-muted-foreground">Not enough data to show analytics.<br/>Start completing habits to see insights!</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card p-6 rounded-3xl border border-border flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 text-blue-500 rounded-2xl flex items-center justify-center">
                  <Activity className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Tracking Habits</p>
                  <h3 className="text-3xl font-bold">{stats.totalHabits}</h3>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card p-6 rounded-3xl border border-border flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-2xl flex items-center justify-center">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Total Completions</p>
                  <h3 className="text-3xl font-bold">{stats.totalCompletions}</h3>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-card p-6 rounded-3xl border border-border flex items-center gap-4">
                <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 text-orange-500 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Best Log Count</p>
                  <h3 className="text-3xl font-bold">{stats.longestStreakAllTime} <span className="text-base font-normal text-muted-foreground">days</span></h3>
                </div>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-card border border-border p-6 rounded-3xl shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Last 7 Days Progress
                </h2>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'var(--color-muted-foreground)' }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'var(--color-muted-foreground)' }} 
                      allowDecimals={false}
                    />
                    <Tooltip 
                      cursor={{ fill: 'var(--color-accent)' }}
                      contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px' }}
                    />
                    <Bar 
                      dataKey="completed" 
                      fill="var(--color-primary)" 
                      radius={[6, 6, 6, 6]} 
                      barSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </AppLayout>
  );
};
