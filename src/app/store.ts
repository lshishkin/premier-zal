import { createStore, combineReducers, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { authReducer } from '@features/auth/model/authSlice';
import { chatReducer } from '@features/chat/model/chatSlice';
import { rootSaga } from './sagas';

const rootReducer = combineReducers({
  auth: authReducer,
  chat: chatReducer,
});

const sagaMiddleware = createSagaMiddleware();

export const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof rootReducer>;
export type Dispatch = typeof store.dispatch;
