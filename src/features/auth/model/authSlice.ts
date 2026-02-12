import { AuthState } from '@shared/types';

const INITIAL_STATE: AuthState = {
  userName: null,
  isAuthenticated: false,
};

// Типы действий (actions)
export const AUTH_ACTIONS = {
  LOGIN_REQUEST: 'auth/LOGIN_REQUEST',
  LOGIN_SUCCESS: 'auth/LOGIN_SUCCESS',
  LOGIN_FAILURE: 'auth/LOGIN_FAILURE',
  LOGOUT: 'auth/LOGOUT',
  RESTORE_SESSION: 'auth/RESTORE_SESSION',
} as const;

// Action-creator'ы
export const loginRequest = (userName: string, roomId: string) => ({
  type: AUTH_ACTIONS.LOGIN_REQUEST,
  payload: { userName, roomId },
});

export const loginSuccess = (userName: string) => ({
  type: AUTH_ACTIONS.LOGIN_SUCCESS,
  payload: { userName },
});

export const loginFailure = () => ({
  type: AUTH_ACTIONS.LOGIN_FAILURE,
});

export const logout = () => ({
  type: AUTH_ACTIONS.LOGOUT,
});

export const restoreSession = (userName: string) => ({
  type: AUTH_ACTIONS.RESTORE_SESSION,
  payload: { userName },
});

// Редьюсер
export type AuthAction =
  | ReturnType<typeof loginRequest>
  | ReturnType<typeof loginSuccess>
  | ReturnType<typeof loginFailure>
  | ReturnType<typeof logout>
  | ReturnType<typeof restoreSession>;

export const authReducer = (
  state: AuthState = INITIAL_STATE,
  action: AuthAction
): AuthState => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_SUCCESS:
      return {
        ...state,
        userName: action.payload.userName,
        isAuthenticated: true,
      };
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        userName: null,
        isAuthenticated: false,
      };
    case AUTH_ACTIONS.RESTORE_SESSION:
      return {
        ...state,
        userName: action.payload.userName,
        isAuthenticated: true,
      };
    default:
      return state;
  }
};
