'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTodoStore } from '@/hooks/useTodoStore';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, Plus, Users, CheckCircle, MessageSquare } from 'lucide-react';
import TodoList from '@/components/TodoList';
import Chat from '@/components/Chat';
import AssignTodo from '@/components/AssignTodo';
import { friends } from '@/lib/mock-data';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { todos, messages, addTodo, toggleTodo, deleteTodo, addMessage } = useTodoStore();
  const router = useRouter();
  const [newTodoText, setNewTodoText] = useState('');
  const [activeTab, setActiveTab] = useState<'tasks' | 'chat'>('tasks');

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) return null;

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoText.trim()) {
      addTodo(newTodoText, undefined, user.id);
      setNewTodoText('');
    }
  };

  const handleAssignTodo = (text: string, friendId: string) => {
    addTodo(text, friendId, user.id);
    const friend = friends.find(f => f.id === friendId);
    addMessage(user.id, `I've assigned a new task to ${friend?.name}: "${text}"`);
  };

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const randomFriend = friends[Math.floor(Math.random() * friends.length)];
      if (randomFriend.isOnline && Math.random() > 0.8) {
        addMessage(randomFriend.id, "Hey! Just checking in on our progress. 🚀");
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [addMessage]);

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <nav className="glass sticky top-0 z-40 px-6 py-4 flex items-center justify-between shadow-sm border-b border-white/20">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-200">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">SocialFlow</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-sm font-bold text-gray-800">{user.name}</span>
            <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Online</span>
          </div>
          <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full border-2 border-blue-500 p-0.5" />
          <button
            onClick={logout}
            className="p-2 text-gray-500 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className={`lg:col-span-8 space-y-8 ${activeTab !== 'tasks' ? 'hidden lg:block' : 'block'}`}>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-2">
                My Tasks <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">{todos.length}</span>
              </h2>
            </div>

            <form onSubmit={handleAddTodo} className="flex gap-2">
              <input
                type="text"
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                placeholder="What's your focus today?"
                className="flex-1 glass border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-blue-600 text-white px-6 rounded-2xl font-bold shadow-lg shadow-blue-200"
              >
                <Plus className="w-6 h-6" />
              </motion.button>
            </form>

            <TodoList
              todos={todos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          </section>

          <section>
            <AssignTodo onAssign={handleAssignTodo} />
          </section>
        </div>

        <div className={`lg:col-span-4 h-[600px] lg:h-[calc(100vh-160px)] lg:sticky lg:top-28 ${activeTab !== 'chat' ? 'hidden lg:block' : 'block'}`}>
          <Chat
            messages={messages}
            onSendMessage={(text, sticker) => addMessage(user.id, text, sticker)}
          />
        </div>
      </main>

      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 glass p-1 rounded-2xl flex shadow-2xl border border-white/50">
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
            activeTab === 'tasks' ? 'bg-blue-600 text-white' : 'text-gray-500'
          }`}
        >
          <CheckCircle className="w-5 h-5" />
          <span className="font-bold">Tasks</span>
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
            activeTab === 'chat' ? 'bg-blue-600 text-white' : 'text-gray-500'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="font-bold">Chat</span>
        </button>
      </div>
    </div>
  );
}
