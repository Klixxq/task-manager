import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Trophy, BarChart3, Sparkles, Star, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

import type { Task, Priority, Category, PlayerStats } from './types';
import { PRIORITY_CONFIG, XP_PER_LEVEL, MOTIVATIONAL_QUOTES } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSound } from './hooks/useSound';
import { ProgressRing } from './components/ProgressRing';
import { Mascot } from './components/Mascot';
import { PomodoroTimer } from './components/PomodoroTimer';
import { TaskList } from './components/TaskList';
import { AddTask } from './components/AddTask';
import { Achievements, ACHIEVEMENTS } from './components/Achievements';
import { Stats } from './components/Stats';

const today = format(new Date(), 'yyyy-MM-dd');

const defaultStats: PlayerStats = {
  level: 1,
  xp: 0,
  totalCompleted: 0,
  streak: 0,
  lastActiveDate: today,
  achievements: [],
  weeklyData: [0, 0, 0, 0, 0, 0, 0],
};

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(`tasks-${today}`, []);
  const [stats, setStats] = useLocalStorage<PlayerStats>('player-stats', defaultStats);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const { playSound } = useSound();

  // Update streak
  useEffect(() => {
    const yesterday = format(new Date(Date.now() - 86400000), 'yyyy-MM-dd');
    if (stats.lastActiveDate !== today) {
      setStats(prev => ({
        ...prev,
        lastActiveDate: today,
        streak: prev.lastActiveDate === yesterday ? prev.streak + 1 : 1,
      }));
    }
  }, []);

  // Rotate quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex(prev => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const mascotMood = useMemo(() => {
    if (totalCount === 0) return 'neutral' as const;
    if (progress === 100) return 'excited' as const;
    if (progress >= 50) return 'happy' as const;
    return 'neutral' as const;
  }, [progress, totalCount]);

  const addTask = (title: string, priority: Priority, category: Category) => {
    const newTask: Task = {
      id: uuidv4(),
      title,
      completed: false,
      priority,
      category,
      createdAt: Date.now(),
    };
    setTasks(prev => [...prev, newTask]);
    playSound('click');
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === id) {
          const newCompleted = !task.completed;
          if (newCompleted) {
            // Task completed - add XP
            const xpGain = PRIORITY_CONFIG[task.priority].xp;
            playSound('complete');

            setStats(prevStats => {
              const newXp = prevStats.xp + xpGain;
              const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;
              const leveledUp = newLevel > prevStats.level;

              // Update weekly data
              const dayOfWeek = new Date().getDay();
              const adjustedDay = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
              const newWeeklyData = [...prevStats.weeklyData];
              newWeeklyData[adjustedDay] = (newWeeklyData[adjustedDay] || 0) + 1;

              // Check achievements
              const newStats: PlayerStats = {
                ...prevStats,
                xp: newXp % XP_PER_LEVEL,
                level: newLevel,
                totalCompleted: prevStats.totalCompleted + 1,
                weeklyData: newWeeklyData,
                lastActiveDate: today,
              };

              const newAchievements = ACHIEVEMENTS
                .filter(a => a.condition(newStats) && !prevStats.achievements.includes(a.id))
                .map(a => a.id);

              if (newAchievements.length > 0) {
                newStats.achievements = [...prevStats.achievements, ...newAchievements];
              }

              if (leveledUp) {
                setTimeout(() => {
                  setShowLevelUp(true);
                  playSound('levelup');
                  confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#a855f7', '#6366f1', '#06b6d4', '#facc15'],
                  });
                }, 300);
              }

              return newStats;
            });
          }
          return { ...task, completed: newCompleted, completedAt: newCompleted ? Date.now() : undefined };
        }
        return task;
      })
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    playSound('click');
  };

  const reorderTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed));
    playSound('click');
  };

  const handlePomodoroComplete = () => {
    // Award bonus XP for completing a pomodoro
    setStats(prev => {
      const newXp = prev.xp + 15;
      const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;
      return { ...prev, xp: newXp % XP_PER_LEVEL, level: newLevel };
    });
  };

  // Check if all tasks completed - fire confetti
  useEffect(() => {
    if (totalCount > 0 && completedCount === totalCount) {
      const timer = setTimeout(() => {
        confetti({
          particleCount: 200,
          spread: 120,
          origin: { y: 0.5 },
          colors: ['#a855f7', '#6366f1', '#06b6d4', '#10b981', '#facc15', '#ef4444'],
        });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [completedCount, totalCount]);

  const xpProgress = (stats.xp / XP_PER_LEVEL) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-lg mx-auto px-4 py-6 pb-20">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            ⚔️ Quest Day
          </h1>
          <p className="text-white/40 text-sm mt-1">
            {format(new Date(), 'd MMMM, EEEE', { locale: ru })}
          </p>
        </motion.header>

        {/* Player Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 mb-4"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-lg font-bold shadow-lg shadow-purple-500/20">
                {stats.level}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Уровень {stats.level}</p>
                <p className="text-xs text-white/40">{stats.xp}/{XP_PER_LEVEL} XP</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowStats(true)}
                className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-all"
              >
                <BarChart3 size={18} />
              </button>
              <button
                onClick={() => setShowAchievements(true)}
                className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-all"
              >
                <Trophy size={18} />
              </button>
            </div>
          </div>
          {/* XP Progress Bar */}
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Progress & Mascot */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 mb-4"
        >
          <ProgressRing progress={progress} />
          <div className="flex flex-col items-center">
            <Mascot mood={mascotMood} />
          </div>
        </motion.div>

        {/* Motivational Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-4"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-sm text-white/40 italic"
            >
              "{MOTIVATIONAL_QUOTES[quoteIndex]}"
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Pomodoro Timer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-4"
        >
          <PomodoroTimer onPomodoroComplete={handlePomodoroComplete} />
        </motion.div>

        {/* Add Task */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-4"
        >
          <AddTask onAdd={addTask} />
        </motion.div>

        {/* Task List */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-white/60 flex items-center gap-2">
              <Star size={14} className="text-yellow-400" />
              Квесты на сегодня
              {totalCount > 0 && (
                <span className="text-white/30">({completedCount}/{totalCount})</span>
              )}
            </h2>
            {completedCount > 0 && (
              <button
                onClick={clearCompleted}
                className="text-xs text-white/30 hover:text-red-400 transition-colors flex items-center gap-1"
              >
                <Trash2 size={12} /> Очистить
              </button>
            )}
          </div>
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onReorder={reorderTasks}
          />
        </motion.div>

        {/* All done message */}
        <AnimatePresence>
          {totalCount > 0 && completedCount === totalCount && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-6 text-center p-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20"
            >
              <div className="text-4xl mb-2">🎉</div>
              <p className="text-lg font-bold text-green-300">Все квесты выполнены!</p>
              <p className="text-sm text-white/50 mt-1">Ты настоящий герой! Отличная работа!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Level Up Modal */}
      <AnimatePresence>
        {showLevelUp && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowLevelUp(false)} />
            <motion.div
              className="relative text-center p-8 bg-gradient-to-br from-purple-900/90 to-indigo-900/90 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-2xl shadow-purple-500/20"
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.5, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-6xl mb-4"
              >
                ⭐
              </motion.div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent mb-2">
                Новый уровень!
              </h2>
              <p className="text-4xl font-bold text-white mb-2">{stats.level}</p>
              <p className="text-white/50 text-sm mb-4">Ты становишься сильнее с каждым квестом!</p>
              <button
                onClick={() => setShowLevelUp(false)}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium hover:from-purple-600 hover:to-indigo-600 transition-all"
              >
                Продолжить! 🚀
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievements Modal */}
      <AnimatePresence>
        {showAchievements && (
          <Achievements stats={stats} onClose={() => setShowAchievements(false)} />
        )}
      </AnimatePresence>

      {/* Stats Modal */}
      <AnimatePresence>
        {showStats && (
          <Stats stats={stats} onClose={() => setShowStats(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
