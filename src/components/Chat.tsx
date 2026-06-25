'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, ShieldCheck, Lock } from 'lucide-react';
import { Message, Sticker } from '@/lib/types';
import { friends, stickers } from '@/lib/mock-data';
import { decryptMessage } from '@/lib/encryption';
import StickerPicker from './StickerPicker';
import { useAuth } from '@/context/AuthContext';

interface ChatProps {
  messages: Message[];
  onSendMessage: (text: string, sticker?: string) => void;
}

export default function Chat({ messages, onSendMessage }: ChatProps) {
  const [inputText, setInputText] = useState('');
  const [showStickers, setShowStickers] = useState(false);
  const { user } = useAuth();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  const handleStickerSelect = (sticker: Sticker) => {
    onSendMessage('', sticker.url);
    setShowStickers(false);
  };

  return (
    <div className="flex flex-col h-full glass rounded-2xl shadow-lg overflow-hidden border border-blue-100">
      <div className="bg-blue-600 p-4 flex items-center justify-between text-white shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold">Team Chat</h2>
            <p className="text-[10px] flex items-center gap-1 opacity-80 uppercase tracking-wider">
              <Lock className="w-3 h-3" /> End-to-end encrypted
            </p>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        {messages.map((msg, idx) => {
          const sender = friends.find(f => f.id === msg.senderId) || (msg.senderId === user?.id ? user : null);
          const isMe = msg.senderId === user?.id;

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                <span className="text-[10px] text-gray-500 mb-1 px-2 font-semibold uppercase">{sender?.name}</span>
                <div className={`rounded-2xl p-3 shadow-sm ${
                  isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'
                }`}>
                  {msg.sticker ? (
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      src={msg.sticker}
                      alt="sticker"
                      className="w-24 h-24 object-contain"
                    />
                  ) : (
                    <p className="text-sm leading-relaxed">{decryptMessage(msg.text)}</p>
                  )}
                  <p className={`text-[8px] mt-1 text-right opacity-60`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={() => setShowStickers(!showStickers)}
            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
          >
            <Smile className="w-6 h-6" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a secure message..."
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 shadow-md transition-all active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>

          <AnimatePresence>
            {showStickers && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-full mb-2 left-0 z-50"
              >
                <StickerPicker onSelect={handleStickerSelect} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </form>
    </div>
  );
}
