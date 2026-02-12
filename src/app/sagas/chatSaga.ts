import { put, takeEvery, call } from 'redux-saga/effects';
import { CHAT_ACTIONS, loadRoomSuccess, sendMessageSuccess } from '@features/chat/model/chatSlice';
import { Message, Room } from '@shared/types';

// Эмулируем асинхронную задержку
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Вспомогательная функция: получить сообщения из localStorage
function getMessagesFromStorage(roomId: string): Message[] {
  const stored = localStorage.getItem(`room_${roomId}`);
  return stored ? JSON.parse(stored) : [];
}

// Вспомогательная функция: сохранить сообщения в localStorage
function saveMessagesToStorage(roomId: string, messages: Message[]): void {
  localStorage.setItem(`room_${roomId}`, JSON.stringify(messages));
}

function* handleLoadRoomRequest(action: any) {
  try {
    const { roomId } = action.payload;
    
    // Эмулируем асинхронную операцию с задержкой
    yield call(delay, 400);
    
    // Загружаем сообщения из localStorage
    const messages: Message[] = yield call(() => getMessagesFromStorage(roomId));
    
    const room: Room = {
      id: roomId,
      name: roomId,
      messages: messages,
    };
    
    yield put(loadRoomSuccess(room));
  } catch (error) {
    console.error('Ошибка при загрузке комнаты:', error);
  }
}

function* handleSendMessageRequest(action: any) {
  try {
    const { roomId, text, author, image } = action.payload;
    
    // Эмулируем асинхронную операцию с задержкой
    yield call(delay, 350);
    
    // Создаём сообщение
    const message: Message = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      author,
      timestamp: Date.now(),
      roomId,
      image: image || null,
    };
    
    // Получаем существующие сообщения
    const existingMessages: Message[] = yield call(() => getMessagesFromStorage(roomId));
    
    // Сохраняем обновлённый список сообщений в localStorage
    const updatedMessages = [...existingMessages, message];
    yield call(() => saveMessagesToStorage(roomId, updatedMessages));
    
    yield put(sendMessageSuccess(message));
  } catch (error) {
    console.error('Ошибка при отправке сообщения:', error);
  }
}

export function* chatSaga() {
  yield takeEvery(CHAT_ACTIONS.LOAD_ROOM_REQUEST, handleLoadRoomRequest);
  yield takeEvery(CHAT_ACTIONS.SEND_MESSAGE_REQUEST, handleSendMessageRequest);
}
