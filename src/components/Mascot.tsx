import { motion } from 'framer-motion';

interface MascotProps {
  mood: 'happy' | 'neutral' | 'excited' | 'sleeping';
}

export function Mascot({ mood }: MascotProps) {
  const faces: Record<string, { eyes: string; mouth: string; body: string }> = {
    happy: { eyes: '◕ ◕', mouth: '◡', body: '🐱' },
    neutral: { eyes: '• •', mouth: '—', body: '🐱' },
    excited: { eyes: '★ ★', mouth: '▽', body: '🐱' },
    sleeping: { eyes: '– –', mouth: 'з', body: '😴' },
  };

  const face = faces[mood];

  return (
    <motion.div
      className="flex flex-col items-center"
      animate={mood === 'excited' ? { y: [0, -5, 0] } : { y: [0, -2, 0] }}
      transition={{ repeat: Infinity, duration: mood === 'excited' ? 0.5 : 2 }}
    >
      <div className="relative">
        <motion.div
          className="text-5xl"
          animate={{ rotate: mood === 'excited' ? [0, -5, 5, 0] : [0, 0] }}
          transition={{ repeat: Infinity, duration: 0.3 }}
        >
          {face.body}
        </motion.div>
        {mood === 'excited' && (
          <>
            <motion.span
              className="absolute -top-2 -right-2 text-lg"
              animate={{ opacity: [1, 0], scale: [1, 1.5] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
            >
              ✨
            </motion.span>
            <motion.span
              className="absolute -top-1 -left-2 text-lg"
              animate={{ opacity: [0, 1], scale: [1, 1.5] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
            >
              ⭐
            </motion.span>
          </>
        )}
      </div>
      <motion.div
        className="mt-1 px-3 py-1 bg-white/10 rounded-full text-xs text-white/70 backdrop-blur-sm"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {mood === 'excited' && 'Ты крут! 🔥'}
        {mood === 'happy' && 'Отличная работа! 👏'}
        {mood === 'neutral' && 'Давай начнём! 💪'}
        {mood === 'sleeping' && 'Пора за дело... 😴'}
      </motion.div>
    </motion.div>
  );
}
