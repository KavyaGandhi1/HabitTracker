import React from 'react';
import { Check, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { format, isSameDay, subDays } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export const HabitCard = ({ habit, onToggle, onEdit, onDelete, selectedDate = new Date() }) => {
  const [showMenu, setShowMenu] = React.useState(false);

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const isCompleted = habit.completedDates?.includes(dateStr);

  const currentStreak = React.useMemo(() => {
    let streak = 0;
    const today = new Date();
    // Simplified streak check for today backwards
    let checkDate = new Date();
    
    while (true) {
      const dStr = format(checkDate, 'yyyy-MM-dd');
      if (habit.completedDates?.includes(dStr)) {
        streak++;
        checkDate = subDays(checkDate, 1);
      } else {
        // If today is not completed, we should check yesterday to keep streak alive
        if (isSameDay(checkDate, today)) {
          checkDate = subDays(checkDate, 1);
        } else {
          break;
        }
      }
    }
    return streak;
  }, [habit.completedDates]);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex items-center gap-4 relative group"
    >
      <button 
        onClick={() => onToggle(habit.id, dateStr)}
        className="flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center transition-all cursor-pointer shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        style={{ 
          backgroundColor: isCompleted ? habit.color : 'transparent',
          borderColor: isCompleted ? habit.color : 'var(--color-border)',
          borderWidth: '2px',
          color: isCompleted ? '#ffffff' : 'transparent'
        }}
        aria-label="Toggle habit completion"
      >
        <Check className="w-5 h-5" strokeWidth={3} />
      </button>

      <div className="flex-1 min-w-0">
        <h3 className={`font-semibold text-lg truncate transition-all ${isCompleted ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
          {habit.title}
        </h3>
        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: habit.color }} />
            {habit.category}
          </span>
          {currentStreak > 0 && (
            <span className="flex items-center gap-1 text-orange-500 font-medium">
              🔥 {currentStreak} day streak
            </span>
          )}
        </div>
      </div>

      <div className="relative">
        <button 
          onClick={() => setShowMenu(!showMenu)}
          className="p-2 text-muted-foreground hover:bg-accent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <MoreVertical className="w-5 h-5" />
        </button>

        <AnimatePresence>
          {showMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute right-0 top-full mt-1 w-36 bg-popover border border-border rounded-xl shadow-lg z-20 overflow-hidden py-1"
              >
                <button 
                  onClick={() => {
                    setShowMenu(false);
                    onEdit(habit);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-accent flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" /> Edit
                </button>
                <button 
                  onClick={() => {
                    setShowMenu(false);
                    onDelete(habit.id);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-destructive/10 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
