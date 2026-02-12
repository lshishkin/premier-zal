export interface Message {
  id: string;
  text: string;
  author: string;
  timestamp: number;
  roomId: string;
  image?: string | null;
}

export interface Room {
  id: string;
  name: string;
  messages: Message[];
}

export interface AuthState {
  userName: string | null;
  isAuthenticated: boolean;
}

export interface ChatState {
  rooms: Record<string, Room>;
  currentRoomId: string | null;
  isLoading: boolean;
  error: string | null;
}

export interface RootState {
  auth: AuthState;
  chat: ChatState;
}
