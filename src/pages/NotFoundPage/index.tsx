import { Box, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const Center = styled(Box)(({ theme }) => ({
  minHeight: '80vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(2),
}));

export const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <Center>
      <Typography variant="h3">404</Typography>
      <Typography variant="h6">Страница не найдена</Typography>
      <Typography variant="body2">Похоже, вы попали на несуществующий адрес.</Typography>
      <Button variant="contained" onClick={() => navigate(-1)}>Назад</Button>
    </Center>
  );
};
