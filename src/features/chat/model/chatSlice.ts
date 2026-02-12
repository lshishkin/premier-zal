import { ChatState, Message, Room } from '@shared/types';

const INITIAL_STATE: ChatState = {
  rooms: {},
  currentRoomId: null,
  isLoading: false,
  error: null,
};

// Типы действий (actions)
export const CHAT_ACTIONS = {
  LOAD_ROOM_REQUEST: 'chat/LOAD_ROOM_REQUEST',
  LOAD_ROOM_SUCCESS: 'chat/LOAD_ROOM_SUCCESS',
  LOAD_ROOM_FAILURE: 'chat/LOAD_ROOM_FAILURE',
  SET_CURRENT_ROOM: 'chat/SET_CURRENT_ROOM',
  SEND_MESSAGE_REQUEST: 'chat/SEND_MESSAGE_REQUEST',
  SEND_MESSAGE_SUCCESS: 'chat/SEND_MESSAGE_SUCCESS',
  SEND_MESSAGE_FAILURE: 'chat/SEND_MESSAGE_FAILURE',
} as const;

// Action-creator'ы
export const loadRoomRequest = (roomId: string) => ({
  type: CHAT_ACTIONS.LOAD_ROOM_REQUEST,
  payload: { roomId },
});

export const loadRoomSuccess = (room: Room) => ({
  type: CHAT_ACTIONS.LOAD_ROOM_SUCCESS,
  payload: { room },
});

export const loadRoomFailure = (error: string) => ({
  type: CHAT_ACTIONS.LOAD_ROOM_FAILURE,
  payload: { error },
});

export const setCurrentRoom = (roomId: string) => ({
  type: CHAT_ACTIONS.SET_CURRENT_ROOM,
  payload: { roomId },
});

export const sendMessageRequest = (roomId: string, text: string, author: string, image?: string | null) => ({
  type: CHAT_ACTIONS.SEND_MESSAGE_REQUEST,
  payload: { roomId, text, author, image },
});

export const sendMessageSuccess = (message: Message) => ({
  type: CHAT_ACTIONS.SEND_MESSAGE_SUCCESS,
  payload: { message },
});

export const sendMessageFailure = (error: string) => ({
  type: CHAT_ACTIONS.SEND_MESSAGE_FAILURE,
  payload: { error },
});

// Редьюсер
export type ChatAction =
  | ReturnType<typeof loadRoomRequest>
  | ReturnType<typeof loadRoomSuccess>
  | ReturnType<typeof loadRoomFailure>
  | ReturnType<typeof setCurrentRoom>
  | ReturnType<typeof sendMessageRequest>
  | ReturnType<typeof sendMessageSuccess>
  | ReturnType<typeof sendMessageFailure>;

export const chatReducer = (
  state: ChatState = INITIAL_STATE,
  action: ChatAction
): ChatState => {
  switch (action.type) {
    case CHAT_ACTIONS.LOAD_ROOM_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case CHAT_ACTIONS.LOAD_ROOM_SUCCESS:
      return {
        ...state,
        rooms: {
          ...state.rooms,
          [action.payload.room.id]: action.payload.room,
        },
        isLoading: false,
        error: null,
      };
    case CHAT_ACTIONS.LOAD_ROOM_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload.error,
      };
    case CHAT_ACTIONS.SET_CURRENT_ROOM:
      return {
        ...state,
        currentRoomId: action.payload.roomId,
      };
    case CHAT_ACTIONS.SEND_MESSAGE_SUCCESS:
      const { message } = action.payload;
      return {
        ...state,
        rooms: {
          ...state.rooms,
          [message.roomId]: {
            ...state.rooms[message.roomId],
            messages: [...(state.rooms[message.roomId]?.messages || []), message],
          },
        },
        error: null,
      };
    case CHAT_ACTIONS.SEND_MESSAGE_FAILURE:
      return {
        ...state,
        error: action.payload.error,
      };
    default:
      return state;
  }
};
