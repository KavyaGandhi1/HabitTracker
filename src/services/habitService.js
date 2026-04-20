import { db, useDummyData } from './firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, where } from 'firebase/firestore';

const DUMMY_HABITS_KEY = 'dummy_habits';

// Helper to get dummy habits
const getDummyHabits = () => {
  const data = localStorage.getItem(DUMMY_HABITS_KEY);
  return data ? JSON.parse(data) : [];
};

// Helper to save dummy habits
const saveDummyHabits = (habits) => {
  localStorage.setItem(DUMMY_HABITS_KEY, JSON.stringify(habits));
};

export const habitService = {
  async getHabits(userId) {
    if (useDummyData) {
      return getDummyHabits().filter(h => h.userId === userId);
    }
    const q = query(collection(db, 'habits'), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async addHabit(habitData) {
    if (useDummyData) {
      const habits = getDummyHabits();
      const newHabit = {
        ...habitData,
        id: Math.random().toString(36).substring(2, 10),
        createdAt: new Date().toISOString()
      };
      habits.push(newHabit);
      saveDummyHabits(habits);
      return newHabit;
    }
    const docRef = await addDoc(collection(db, 'habits'), {
      ...habitData,
      createdAt: new Date().toISOString()
    });
    return { id: docRef.id, ...habitData };
  },

  async updateHabit(id, updates) {
    if (useDummyData) {
      const habits = getDummyHabits();
      const index = habits.findIndex(h => h.id === id);
      if (index !== -1) {
        habits[index] = { ...habits[index], ...updates };
        saveDummyHabits(habits);
      }
      return;
    }
    const habitRef = doc(db, 'habits', id);
    await updateDoc(habitRef, updates);
  },

  async deleteHabit(id) {
    if (useDummyData) {
      let habits = getDummyHabits();
      habits = habits.filter(h => h.id !== id);
      saveDummyHabits(habits);
      return;
    }
    const habitRef = doc(db, 'habits', id);
    await deleteDoc(habitRef);
  }
};
