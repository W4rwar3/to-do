import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Todo, Message } from '@/lib/types';
import { encryptMessage } from '@/lib/encryption';

interface TodoState {
  todos: Todo[];
  messages: Message[];
  addTodo: (text: string, assignedTo?: string, assignedBy?: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  addMessage: (senderId: string, text: string, sticker?: string) => void;
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],
      messages: [],
      addTodo: (text, assignedTo, assignedBy) => set((state) => {
        const newTodo: Todo = {
          id: Math.random().toString(36).substring(7),
          text,
          completed: false,
          assignedTo,
          assignedBy,
          createdAt: Date.now(),
        };
        return { todos: [newTodo, ...state.todos] };
      }),
      toggleTodo: (id) => set((state) => ({
        todos: state.todos.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        ),
      })),
      deleteTodo: (id) => set((state) => ({
        todos: state.todos.filter((t) => t.id !== id),
      })),
      addMessage: (senderId, text, sticker) => set((state) => {
        const newMessage: Message = {
          id: Math.random().toString(36).substring(7),
          senderId,
          text: encryptMessage(text),
          timestamp: Date.now(),
          sticker,
        };
        return { messages: [...state.messages, newMessage] };
      }),
    }),
    {
      name: 'todo-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
