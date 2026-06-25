'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trash2, User as UserIcon } from 'lucide-react';
import { Todo } from '@/lib/types';
import { friends } from '@/lib/mock-data';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const assignedFriend = friends.find(f => f.id === todo.assignedTo);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.01 }}
      className="glass p-4 rounded-xl flex items-center gap-4 group mb-3 shadow-sm hover:shadow-md transition-shadow"
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={cn(
          "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
          todo.completed ? "bg-green-500 border-green-500" : "border-gray-300 hover:border-green-500"
        )}
      >
        <AnimatePresence>
          {todo.completed && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Check className="w-4 h-4 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-gray-800 transition-all truncate",
          todo.completed && "line-through text-gray-400"
        )}>
          {todo.text}
        </p>
        {assignedFriend && (
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[10px] text-gray-500 uppercase font-semibold">Assigned to:</span>
            <span className="text-xs text-blue-600 font-medium">{assignedFriend.name}</span>
          </div>
        )}
      </div>

      <button
        onClick={() => onDelete(todo.id)}
        className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </motion.div>
  );
}
