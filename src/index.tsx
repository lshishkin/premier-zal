import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { App } from './app/App';
import { loadRoomSuccess } from '@features/chat/model/chatSlice';

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

// Синхронизация сообщений между вкладками: слушаем изменение localStorage
window.addEventListener('storage', (event: StorageEvent) => {
  if (!event.key) return;
  // Ожидаем ключи формата: room_{roomId}
  if (event.key.startsWith('room_')) {
    const roomId = event.key.slice('room_'.length);
    const messages = event.newValue ? JSON.parse(event.newValue) : [];
    // Диспатчим загрузку комнаты с новыми сообщениями
    const roomAction = loadRoomSuccess({ id: roomId, name: roomId, messages }) as ReturnType<typeof loadRoomSuccess>;
    store.dispatch(roomAction);
  }
});
