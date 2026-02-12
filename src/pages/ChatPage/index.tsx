import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Container,
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { RootState } from '@app/store';
import {
  loadRoomRequest,
  setCurrentRoom,
  sendMessageRequest,
} from '@features/chat/model/chatSlice';
import { logout } from '@features/auth/model/authSlice';
import { MessageList } from '@features/chat/ui/MessageList';
import { MessageInput } from '@features/chat/ui/MessageInput';

const ChatContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  backgroundColor: '#f5f5f5',
});

const ChatContent = styled(Container)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  overflow: 'hidden',
}));

export const ChatPage = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userName = useSelector((state: RootState) => state.auth.userName);
  const rooms = useSelector((state: RootState) => state.chat.rooms);
  const isLoading = useSelector((state: RootState) => state.chat.isLoading);

  const currentRoom = roomId ? rooms[roomId] : null;
  const messages = currentRoom?.messages || [];

  useEffect(() => {
    if (roomId) {
      dispatch(setCurrentRoom(roomId));
      dispatch(loadRoomRequest(roomId));
    }
  }, [roomId, dispatch]);

  const handleSendMessage = (text: string, image?: string | null) => {
    if (roomId && userName) {
      dispatch(sendMessageRequest(roomId, text, userName, image));
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    sessionStorage.removeItem('userName');
    sessionStorage.removeItem('currentRoom');
    navigate('/login');
  };

  return (
    <ChatContainer>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flex: 1 }}>
            #{roomId} - Локальный чат
          </Typography>
          <Typography variant="body2" sx={{ marginRight: 2 }}>
            {userName}
          </Typography>
          <Button color="inherit" onClick={handleLogout} size="small">
            Выйти
          </Button>
        </Toolbar>
      </AppBar>

      <ChatContent maxWidth="md">
        <MessageList messages={messages} isLoading={isLoading} />
        <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </ChatContent>
    </ChatContainer>
  );
};
