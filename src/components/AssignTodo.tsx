'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, ChevronDown } from 'lucide-react';
import { friends } from '@/lib/mock-data';

interface AssignTodoProps {
  onAssign: (text: string, friendId: string) => void;
}

export default function AssignTodo({ onAssign }: AssignTodoProps) {
  const [text, setText] = useState('');
  const [friendId, setFriendId] = useState(friends[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAssign(text, friendId);
      setText('');
    }
  };

  return (
    <div className="glass p-6 rounded-2xl shadow-lg border border-blue-50">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-blue-100 rounded-lg">
          <UserPlus className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="font-bold text-gray-800">Assign to Friend</h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Select Friend</label>
          <div className="relative">
            <select
              value={friendId}
              onChange={(e) => setFriendId(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm appearance-none focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            >
              {friends.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Task Description</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What should they do?"
            className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors"
        >
          Assign Task
        </motion.button>
      </form>
    </div>
  );
}
