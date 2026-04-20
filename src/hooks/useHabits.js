import { useState, useEffect, useCallback } from 'react';
import { habitService } from '../services/habitService';
import { useAuth } from '../context/AuthContext';

export const useHabits = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { currentUser } = useAuth();

  const fetchHabits = useCallback(async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      const data = await habitService.getHabits(currentUser.uid);
      setHabits(data || []);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch habits');
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  const addHabit = async (habitData) => {
    try {
      const newHabit = await habitService.addHabit({
        ...habitData,
        userId: currentUser.uid,
        completedDates: [] // Array of ISO date strings (YYYY-MM-DD format based)
      });
      setHabits(prev => [...prev, newHabit]);
      return newHabit;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const updateHabit = async (id, updates) => {
    try {
      await habitService.updateHabit(id, updates);
      setHabits(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const deleteHabit = async (id) => {
    try {
      await habitService.deleteHabit(id);
      setHabits(prev => prev.filter(h => h.id !== id));
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const toggleHabitDate = async (id, dateStr) => {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;
    
    const completedDates = habit.completedDates || [];
    const isCompleted = completedDates.includes(dateStr);
    
    const nextDates = isCompleted 
      ? completedDates.filter(d => d !== dateStr) 
      : [...completedDates, dateStr];

    await updateHabit(id, { completedDates: nextDates });
  };

  return {
    habits,
    loading,
    error,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitDate,
    refreshHabits: fetchHabits
  };
};
