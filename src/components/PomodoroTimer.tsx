import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { useSound } from '../hooks/useSound';

interface PomodoroTimerProps {
  onPomodoroComplete?: () => void;
}

export function PomodoroTimer({ onPomodoroComplete }: PomodoroTimerProps) {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const { playSound } = useSound();

  const WORK_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      playSound('levelup');
      if (mode === 'work') {
        setSessions(prev => prev + 1);
        onPomodoroComplete?.();
        setMode('break');
        setTimeLeft(BREAK_TIME);
      } else {
        setMode('work');
        setTimeLeft(WORK_TIME);
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft, mode]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
    playSound('click');
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'work' ? WORK_TIME : BREAK_TIME);
    playSound('click');
  };

  const switchMode = (newMode: 'work' | 'break') => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(newMode === 'work' ? WORK_TIME : BREAK_TIME);
    playSound('click');
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalTime = mode === 'work' ? WORK_TIME : BREAK_TIME;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Brain size={18} className="text-purple-400" />
          Pomodoro
        </h3>
        <div className="flex gap-1">
          <button
            onClick={() => switchMode('work')}
            className={`px-2 py-1 rounded-lg text-xs transition-all ${
              mode === 'work' ? 'bg-purple-500/30 text-purple-300' : 'text-white/50 hover:text-white/70'
            }`}
          >
            Работа
          </button>
          <button
            onClick={() => switchMode('break')}
            className={`px-2 py-1 rounded-lg text-xs transition-all ${
              mode === 'break' ? 'bg-green-500/30 text-green-300' : 'text-white/50 hover:text-white/70'
            }`}
          >
            Отдых
          </button>
        </div>
      </div>

      <div className="relative flex items-center justify-center mb-4">
        <svg width="140" height="140" className="transform -rotate-90">
          <circle cx="70" cy="70" r="60" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="none" />
          <motion.circle
            cx="70"
            cy="70"
            r="60"
            stroke={mode === 'work' ? '#a855f7' : '#10b981'}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 60}
            animate={{ strokeDashoffset: 2 * Math.PI * 60 * (1 - progress / 100) }}
            transition={{ duration: 0.5 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={timeLeft}
              className="text-3xl font-mono font-bold text-white"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.15 }}
            >
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
          <span className="text-xs text-white/50 mt-1">
            {mode === 'work' ? '🧠 Фокус' : '☕ Отдых'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          onClick={resetTimer}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
        >
          <RotateCcw size={18} />
        </button>
        <motion.button
          onClick={toggleTimer}
          whileTap={{ scale: 0.95 }}
          className={`p-3 rounded-xl font-medium transition-all ${
            mode === 'work'
              ? 'bg-purple-500/30 hover:bg-purple-500/40 text-purple-300'
              : 'bg-green-500/30 hover:bg-green-500/40 text-green-300'
          }`}
        >
          {isRunning ? <Pause size={22} /> : <Play size={22} />}
        </motion.button>
        <div className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/5">
          <Coffee size={14} className="text-white/50" />
          <span className="text-sm text-white/70">{sessions}</span>
        </div>
      </div>
    </div>
  );
}
