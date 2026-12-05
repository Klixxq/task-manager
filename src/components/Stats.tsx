import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, X, Flame, Target, Zap } from 'lucide-react';
import type { PlayerStats } from '../types';

interface StatsProps {
  stats: PlayerStats;
  onClose: () => void;
}

export function Stats({ stats, onClose }: StatsProps) {
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const chartData = stats.weeklyData.map((value, index) => ({
    day: days[index],
    tasks: value,
  }));

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative w-full max-w-md bg-gray-900/95 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="text-cyan-400" size={24} />
            Статистика
          </h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-white/60 hover:text-white transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <motion.div
            className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl p-3 text-center border border-orange-500/20"
            whileHover={{ scale: 1.05 }}
          >
            <Flame className="mx-auto text-orange-400 mb-1" size={20} />
            <p className="text-lg font-bold text-white">{stats.streak}</p>
            <p className="text-xs text-white/50">Серия дней</p>
          </motion.div>
          <motion.div
            className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl p-3 text-center border border-purple-500/20"
            whileHover={{ scale: 1.05 }}
          >
            <Target className="mx-auto text-purple-400 mb-1" size={20} />
            <p className="text-lg font-bold text-white">{stats.totalCompleted}</p>
            <p className="text-xs text-white/50">Всего задач</p>
          </motion.div>
          <motion.div
            className="bg-gradient-to-br from-yellow-500/20 to-amber-500/20 rounded-xl p-3 text-center border border-yellow-500/20"
            whileHover={{ scale: 1.05 }}
          >
            <Zap className="mx-auto text-yellow-400 mb-1" size={20} />
            <p className="text-lg font-bold text-white">{stats.level}</p>
            <p className="text-xs text-white/50">Уровень</p>
          </motion.div>
        </div>

        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
          <h3 className="text-sm font-medium text-white/70 mb-3">Активность за неделю</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ color: 'white' }}
                  itemStyle={{ color: '#a855f7' }}
                />
                <Bar dataKey="tasks" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
