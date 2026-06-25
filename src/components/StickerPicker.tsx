'use client';
import { motion } from 'framer-motion';
import { stickers } from '@/lib/mock-data';
import { Sticker } from '@/lib/types';

interface StickerPickerProps {
  onSelect: (sticker: Sticker) => void;
}

export default function StickerPicker({ onSelect }: StickerPickerProps) {
  return (
    <div className="glass p-3 rounded-2xl shadow-2xl w-64 border border-blue-50 grid grid-cols-4 gap-2">
      {stickers.map((sticker) => (
        <motion.button
          key={sticker.id}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onSelect(sticker)}
          className="p-1 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <img src={sticker.url} alt={sticker.name} className="w-full h-auto object-contain" />
        </motion.button>
      ))}
    </div>
  );
}
