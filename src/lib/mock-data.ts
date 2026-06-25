import { User, Sticker } from './types';

export const currentUser: User = {
  id: 'user-1',
  name: 'Alex',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  isOnline: true,
};

export const friends: User[] = [
  {
    id: 'user-2',
    name: 'Jordan',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
    isOnline: true,
  },
  {
    id: 'user-3',
    name: 'Taylor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor',
    isOnline: false,
  },
  {
    id: 'user-4',
    name: 'Casey',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey',
    isOnline: true,
  },
];

export const stickers: Sticker[] = [
  { id: 's1', name: 'Thumbs Up', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJndXp4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/3o7abKhOpu0NPGHXYc/giphy.gif' },
  { id: 's2', name: 'Celebration', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJndXp4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/l0Iy6pU5s5T2fV-0M/giphy.gif' },
  { id: 's3', name: 'Heart', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJndXp4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/3o7TKVUn7iM8FMEU24/giphy.gif' },
  { id: 's4', name: 'Clap', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJndXp4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4bmZ4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/3o7TKVUn7iM8FMEU24/giphy.gif' },
];
