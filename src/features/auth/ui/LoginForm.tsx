import { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  MenuItem,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { slugify } from '@shared/utils';

const StyledContainer = styled(Container)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  backgroundColor: '#f5f5f5',
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  maxWidth: 400,
  boxShadow: theme.shadows[5],
}));

const StyledForm = styled('form')(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(3),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

const predefinedRooms = [
  { title: 'Музыка', id: 'music' },
  { title: 'Игры', id: 'games' },
  { title: 'Технологии', id: 'tech' },
  { title: 'Кино', id: 'cinema' },
];

interface LoginFormProps {
  onSubmit: (userName: string, roomId: string) => void;
  isLoading: boolean;
}

export const LoginForm = ({ onSubmit, isLoading }: LoginFormProps) => {
  const [userName, setUserName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [customRoom, setCustomRoom] = useState('');
  const [useCustomRoom, setUseCustomRoom] = useState(false);
  const [allRooms, setAllRooms] = useState(predefinedRooms);

  // Загружаем список комнат из localStorage и мергим с predefinedRooms
  useEffect(() => {
    try {
      const raw = localStorage.getItem('rooms_list');
      const customRooms = raw ? JSON.parse(raw) : [];
      // Мергим: predefined + custom (без дублей)
      const merged = [...predefinedRooms];
      if (Array.isArray(customRooms)) {
        customRooms.forEach((room: any) => {
          if (!merged.some(r => r.id === room.id)) {
            merged.push(room);
          }
        });
      }
      setAllRooms(merged);
    } catch (e) {
      setAllRooms(predefinedRooms);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim() && roomId.trim()) {
      // Преобразуем кастомную комнату в англ slug
      const finalRoomId = useCustomRoom ? slugify(customRoom) : roomId;
      onSubmit(userName, finalRoomId);
    }
  };

  const roomValue = useCustomRoom ? slugify(customRoom) : roomId;

  return (
    <StyledContainer maxWidth="sm">
      <StyledPaper>
        <Typography variant="h4" component="h1" gutterBottom>
          Локальный чат
        </Typography>
        <Typography variant="body2" color="textSecondary" align="center">
          Введите ваше имя и выберите комнату
        </Typography>

        <StyledForm onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Ваше имя"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Введите ваше имя"
            variant="outlined"
            disabled={isLoading}
          />

          {!useCustomRoom && (
            <TextField
              fullWidth
              select
              label="Выбирете комнату"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              variant="outlined"
              disabled={isLoading}
            >
              {allRooms.map((room) => (
                <MenuItem key={room.id} value={room.id}>
                  {room.title}
                </MenuItem>
              ))}
              <MenuItem value="custom">+ Создать новую комнату</MenuItem>
            </TextField>
          )}

          {useCustomRoom && (
            <TextField
              fullWidth
              label="Название комнаты"
              value={customRoom}
              onChange={(e) => setCustomRoom(e.target.value)}
              placeholder="Введите название комнаты"
              variant="outlined"
              disabled={isLoading}
            />
          )}

          {roomId === 'custom' && !useCustomRoom && (
            <Button
              fullWidth
              onClick={() => setUseCustomRoom(true)}
              variant="outlined"
            >
              Создать новую комнату
            </Button>
          )}

          {useCustomRoom && (
            <Button
              fullWidth
              onClick={() => {
                setUseCustomRoom(false);
                setRoomId('');
              }}
              variant="text"
              size="small"
            >
              Обратно к выбору комнаты
            </Button>
          )}

          <Button
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            onClick={handleSubmit}
            disabled={!userName.trim() || !roomValue.trim() || isLoading}
          >
            Войти в чат
          </Button>
        </StyledForm>
      </StyledPaper>
    </StyledContainer>
  );
};
