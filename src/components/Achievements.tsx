import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, X } from 'lucide-react';
import type { Achievement, PlayerStats } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_blood', title: 'Первая кровь', description: 'Выполни первую задачу', icon: '🗡️', condition: (s) => s.totalCompleted >= 1 },
  { id: 'warm_up', title: 'Разминка', description: 'Выполни 5 задач', icon: '🔥', condition: (s) => s.totalCompleted >= 5 },
  { id: 'on_fire', title: 'На огне!', description: 'Выполни 10 задач', icon: '⚡', condition: (s) => s.totalCompleted >= 10 },
  { id: 'unstoppable', title: 'Неостановимый', description: 'Выполни 25 задач', icon: '🌟', condition: (s) => s.totalCompleted >= 25 },
  { id: 'legend', title: 'Легенда', description: 'Выполни 50 задач', icon: '👑', condition: (s) => s.totalCompleted >= 50 },
  { id: 'level5', title: 'Новичок → Опытный', description: 'Достигни 5 уровня', icon: '📈', condition: (s) => s.level >= 5 },
  { id: 'level10', title: 'Мастер продуктивности', description: 'Достигни 10 уровня', icon: '🏆', condition: (s) => s.level >= 10 },
  { id: 'streak3', title: 'Серия!', description: '3 дня подряд', icon: '🔗', condition: (s) => s.streak >= 3 },
  { id: 'streak7', title: 'Недельный воин', description: '7 дней подряд', icon: '⚔️', condition: (s) => s.streak >= 7 },
  { id: 'boss_slayer', title: 'Убийца боссов', description: 'Выполни 5 босс-задач', icon: '🐉', condition: (s) => s.totalCompleted >= 15 },
];

interface AchievementsProps {
  stats: PlayerStats;
  onClose: () => void;
}

export function Achievements({ stats, onClose }: AchievementsProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative w-full max-w-md bg-gray-900/95 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-2xl max-h-[80vh] overflow-y-auto"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Trophy className="text-yellow-400" size={24} />
            Достижения
          </h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-white/60 hover:text-white transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="grid gap-3">
          {ACHIEVEMENTS.map((achievement) => {
            const unlocked = stats.achievements.includes(achievement.id);
            return (
              <motion.div
                key={achievement.id}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                  unlocked
                    ? 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/30'
                    : 'bg-white/5 border-white/5 opacity-50'
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <span className="text-2xl">{unlocked ? achievement.icon : '🔒'}</span>
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${unlocked ? 'text-white' : 'text-white/50'}`}>
                    {achievement.title}
                  </p>
                  <p className="text-xs text-white/50">{achievement.description}</p>
                </div>
                {unlocked && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-green-400 text-xs font-medium"
                  >
                    ✓
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 text-center text-sm text-white/40">
          Разблокировано: {stats.achievements.length} / {ACHIEVEMENTS.length}
        </div>
      </motion.div>
    </motion.div>
  );
}
