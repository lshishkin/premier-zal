import { Message } from '@entities/message';

export interface Room {
  id: string;
  name: string;
  messages: Message[];
}
