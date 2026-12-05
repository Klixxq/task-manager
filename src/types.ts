export type Priority = 'easy' | 'medium' | 'hard' | 'boss';
export type Category = 'work' | 'health' | 'study' | 'personal' | 'creative';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  createdAt: number;
  completedAt?: number;
  pomodoros?: number;
}

export interface PlayerStats {
  level: number;
  xp: number;
  totalCompleted: number;
  streak: number;
  lastActiveDate: string;
  achievements: string[];
  weeklyData: number[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: (stats: PlayerStats) => boolean;
}

export const PRIORITY_CONFIG: Record<Priority, { label: string; xp: number; color: string; emoji: string }> = {
  easy: { label: 'Лёгкий', xp: 10, color: '#4ade80', emoji: '🟢' },
  medium: { label: 'Средний', xp: 25, color: '#facc15', emoji: '🟡' },
  hard: { label: 'Сложный', xp: 50, color: '#f97316', emoji: '🟠' },
  boss: { label: 'БОСС', xp: 100, color: '#ef4444', emoji: '🔴' },
};

export const CATEGORY_CONFIG: Record<Category, { label: string; emoji: string; color: string }> = {
  work: { label: 'Работа', emoji: '💼', color: '#3b82f6' },
  health: { label: 'Здоровье', emoji: '💪', color: '#10b981' },
  study: { label: 'Учёба', emoji: '📚', color: '#8b5cf6' },
  personal: { label: 'Личное', emoji: '🏠', color: '#f59e0b' },
  creative: { label: 'Творчество', emoji: '🎨', color: '#ec4899' },
};

export const XP_PER_LEVEL = 100;

export const MOTIVATIONAL_QUOTES = [
  "Каждый шаг приближает тебя к цели! 🚀",
  "Ты сильнее, чем думаешь! 💪",
  "Маленькие победы создают великие результаты! ⭐",
  "Дисциплина — это мост между целями и достижениями! 🌉",
  "Сегодня ты создаёшь своё завтра! 🌅",
  "Не жди идеального момента — создай его! ⚡",
  "Прогресс, а не совершенство! 📈",
  "Ты уже на пути — это главное! 🛤️",
  "Каждая выполненная задача — это победа! 🏆",
  "Фокус на том, что важно! 🎯",
];
