import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Sparkles } from 'lucide-react';
import type { Priority, Category } from '../types';
import { PRIORITY_CONFIG, CATEGORY_CONFIG } from '../types';

interface AddTaskProps {
  onAdd: (title: string, priority: Priority, category: Category) => void;
}

export function AddTask({ onAdd }: AddTaskProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('personal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim(), priority, category);
      setTitle('');
      setIsOpen(false);
    }
  };

  return (
    <div>
      <AnimatePresence>
        {isOpen && (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 space-y-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Что нужно сделать? 🎯"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-all text-sm"
                autoFocus
              />

              {/* Priority selection */}
              <div>
                <label className="text-xs text-white/40 mb-2 block">Сложность</label>
                <div className="flex gap-2">
                  {(Object.entries(PRIORITY_CONFIG) as [Priority, typeof PRIORITY_CONFIG[Priority]][]).map(([key, config]) => (
                    <motion.button
                      key={key}
                      type="button"
                      onClick={() => setPriority(key)}
                      whileTap={{ scale: 0.95 }}
                      className={`flex-1 py-2 px-2 rounded-xl text-xs font-medium transition-all border ${
                        priority === key
                          ? 'border-opacity-50 shadow-lg'
                          : 'border-transparent bg-white/5 text-white/50 hover:bg-white/10'
                      }`}
                      style={
                        priority === key
                          ? { backgroundColor: `${config.color}20`, borderColor: config.color, color: config.color }
                          : {}
                      }
                    >
                      {config.emoji} {config.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Category selection */}
              <div>
                <label className="text-xs text-white/40 mb-2 block">Категория</label>
                <div className="flex gap-2 flex-wrap">
                  {(Object.entries(CATEGORY_CONFIG) as [Category, typeof CATEGORY_CONFIG[Category]][]).map(([key, config]) => (
                    <motion.button
                      key={key}
                      type="button"
                      onClick={() => setCategory(key)}
                      whileTap={{ scale: 0.95 }}
                      className={`py-2 px-3 rounded-xl text-xs font-medium transition-all border ${
                        category === key
                          ? 'border-opacity-50 shadow-lg'
                          : 'border-transparent bg-white/5 text-white/50 hover:bg-white/10'
                      }`}
                      style={
                        category === key
                          ? { backgroundColor: `${config.color}20`, borderColor: config.color, color: config.color }
                          : {}
                      }
                    >
                      {config.emoji} {config.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium text-sm hover:from-purple-600 hover:to-indigo-600 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} />
                  Добавить квест
                </motion.button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 rounded-xl bg-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 rounded-xl border-2 border-dashed border-white/10 hover:border-purple-500/40 text-white/40 hover:text-purple-300 transition-all flex items-center justify-center gap-2 text-sm"
        >
          <Plus size={18} />
          Новый квест
        </motion.button>
      )}
    </div>
  );
}
