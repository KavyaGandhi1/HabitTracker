import React, { useState } from 'react';
import { format, addDays, subDays } from 'date-fns';
import { ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import { useHabits } from '../hooks/useHabits';
import { AppLayout } from '../components/layout/AppLayout';
import { HabitCard } from '../components/habits/HabitCard';
import { HabitForm } from '../components/habits/HabitForm';
import { motion, AnimatePresence } from 'framer-motion';

export const Dashboard = () => {
  const { habits, loading, addHabit, updateHabit, deleteHabit, toggleHabitDate } = useHabits();
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  const handlePrevDay = () => setSelectedDate(prev => subDays(prev, 1));
  const handleNextDay = () => setSelectedDate(prev => addDays(prev, 1));
  const handleToday = () => setSelectedDate(new Date());

  const handleSaveHabit = async (data) => {
    if (editingHabit) {
      await updateHabit(editingHabit.id, data);
    } else {
      await addHabit(data);
    }
  };

  const openEditForm = (habit) => {
    setEditingHabit(habit);
    setIsFormOpen(true);
  };

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const totalHabits = habits.length;
  const completedHabits = habits.filter(h => h.completedDates?.includes(dateStr)).length;
  const progressPercent = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

  return (
    <AppLayout onAddHabit={() => { setEditingHabit(null); setIsFormOpen(true); }}>
      <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8">
        
        {/* Header & Date Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Your Dashboard</h1>
            <p className="text-muted-foreground mt-1">Track your daily progress and maintain streaks.</p>
          </div>
          
          <div className="flex items-center gap-4 bg-card px-4 py-2 rounded-2xl border border-border shadow-sm w-fit">
            <button onClick={handlePrevDay} className="p-1.5 hover:bg-accent rounded-lg transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div 
              onClick={handleToday}
              className="font-medium min-w-[120px] text-center cursor-pointer hover:text-primary transition-colors"
            >
              {format(selectedDate, 'MMM d, yyyy')}
            </div>
            <button onClick={handleNextDay} className="p-1.5 hover:bg-accent rounded-lg transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Overview Section */}
        {totalHabits > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-3xl p-6 shadow-sm"
          >
            <div className="flex justify-between items-end mb-4">
              <div>
                <h2 className="text-lg font-semibold">Today's Progress</h2>
                <p className="text-muted-foreground text-sm">{completedHabits} of {totalHabits} habits completed</p>
              </div>
              <div className="text-3xl font-bold text-primary">{progressPercent}%</div>
            </div>
            <div className="w-full h-3 bg-accent rounded-full overflow-hidden">
              <motion.div 
                class="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        )}

        {/* Habits List */}
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Active Habits
          </h2>
          
          {loading ? (
            <div className="flex justify-center p-12">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
            </div>
          ) : habits.length === 0 ? (
            <div className="text-center p-12 bg-card border border-border border-dashed rounded-3xl">
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-medium mb-2">No habits yet</h3>
              <p className="text-muted-foreground mb-6">Create your first habit to start tracking your progress.</p>
              <button 
                onClick={() => { setEditingHabit(null); setIsFormOpen(true); }}
                className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
              >
                Create a Habit
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              <AnimatePresence>
                {habits.map(habit => (
                  <HabitCard 
                    key={habit.id}
                    habit={habit}
                    selectedDate={selectedDate}
                    onToggle={toggleHabitDate}
                    onEdit={openEditForm}
                    onDelete={deleteHabit}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

      </div>

      <HabitForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSubmit={handleSaveHabit}
        initialData={editingHabit}
      />
    </AppLayout>
  );
};
