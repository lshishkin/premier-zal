import { put, takeEvery, call } from 'redux-saga/effects';
import { AUTH_ACTIONS, loginSuccess } from '@features/auth/model/authSlice';

// Эмулируем асинхронную задержку
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function* handleLoginRequest(action: any) {
  try {
    const { userName, roomId } = action.payload;
    
    // Эмулируем асинхронную операцию с задержкой
    yield call(delay, 300);
    
    // Сохраняем в sessionStorage
    sessionStorage.setItem('userName', userName);
    sessionStorage.setItem('currentRoom', roomId);
    // Обновляем список комнат в localStorage (rooms_list)
    try {
      const raw = localStorage.getItem('rooms_list');
      const rooms = raw ? JSON.parse(raw) : [];
      const exists = Array.isArray(rooms) && rooms.some((r: any) => r.id === roomId);
      if (!exists) {
        const newRoom = { id: roomId, title: roomId };
        const updated = Array.isArray(rooms) ? [...rooms, newRoom] : [newRoom];
        localStorage.setItem('rooms_list', JSON.stringify(updated));
      }
    } catch (e) {
      console.error('Ошибка при обновлении списка комнат:', e);
    }

    yield put(loginSuccess(userName));
  } catch (error) {
    console.error('Ошибка при обработке логина:', error);
  }
}

export function* authSaga() {
  yield takeEvery(AUTH_ACTIONS.LOGIN_REQUEST, handleLoginRequest);
}
