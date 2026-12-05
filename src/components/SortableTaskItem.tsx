import { motion } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Check, Trash2, Clock } from 'lucide-react';
import type { Task } from '../types';
import { PRIORITY_CONFIG, CATEGORY_CONFIG } from '../types';

interface SortableTaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SortableTaskItem({ task, onToggle, onDelete }: SortableTaskItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priority = PRIORITY_CONFIG[task.priority];
  const category = CATEGORY_CONFIG[task.category];

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: isDragging ? 0.8 : 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -100, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`group flex items-center gap-3 p-3 rounded-xl border transition-all ${
        task.completed
          ? 'bg-white/3 border-white/5 opacity-60'
          : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8'
      }`}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-white/20 hover:text-white/50 transition-colors"
      >
        <GripVertical size={16} />
      </button>

      {/* Checkbox */}
      <motion.button
        onClick={() => onToggle(task.id)}
        whileTap={{ scale: 0.8 }}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          task.completed
            ? 'bg-green-500 border-green-500'
            : 'border-white/30 hover:border-white/60'
        }`}
        style={{ borderColor: task.completed ? undefined : priority.color }}
      >
        {task.completed && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
            <Check size={14} className="text-white" />
          </motion.div>
        )}
      </motion.button>

      {/* Task content */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${task.completed ? 'line-through text-white/40' : 'text-white'}`}>
          {task.title}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs px-1.5 py-0.5 rounded-md" style={{ backgroundColor: `${category.color}20`, color: category.color }}>
            {category.emoji} {category.label}
          </span>
          <span className="text-xs px-1.5 py-0.5 rounded-md" style={{ backgroundColor: `${priority.color}20`, color: priority.color }}>
            {priority.emoji} +{priority.xp} XP
          </span>
          {task.pomodoros && task.pomodoros > 0 && (
            <span className="text-xs text-white/40 flex items-center gap-1">
              <Clock size={10} /> {task.pomodoros}
            </span>
          )}
        </div>
      </div>

      {/* Delete button */}
      <motion.button
        onClick={() => onDelete(task.id)}
        whileTap={{ scale: 0.8 }}
        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-all"
      >
        <Trash2 size={14} />
      </motion.button>
    </motion.div>
  );
}
