export type User = {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
};

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  assignedBy?: string; // User ID
  assignedTo?: string; // User ID
  createdAt: number;
};

export type Message = {
  id: string;
  senderId: string;
  text: string; // Encrypted
  timestamp: number;
  sticker?: string; // GIF URL
};

export type Sticker = {
  id: string;
  url: string;
  name: string;
};
