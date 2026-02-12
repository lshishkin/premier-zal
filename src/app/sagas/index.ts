import { all, fork } from 'redux-saga/effects';
import { authSaga } from './authSaga';
import { chatSaga } from './chatSaga';

export function* rootSaga() {
  yield all([
    fork(authSaga),
    fork(chatSaga),
  ]);
}
