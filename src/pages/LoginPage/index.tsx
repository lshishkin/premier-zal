import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginRequest } from '@features/auth/model/authSlice';
import { LoginForm } from '@features/auth/ui/LoginForm';

export const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = (userName: string, roomId: string) => {
    dispatch(loginRequest(userName, roomId));
    setTimeout(() => {
      navigate(`/room/${roomId}`);
    }, 400);
  };

  return <LoginForm onSubmit={handleLogin} isLoading={false} />;
};
