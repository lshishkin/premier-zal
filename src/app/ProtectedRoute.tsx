import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@app/store';
import { restoreSession } from '@features/auth/model/authSlice';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  // Проверяем sessionStorage на наличие существующей сессии и восстанавливаем
  useEffect(() => {
    const userName = sessionStorage.getItem('userName');
    if (userName && !isAuthenticated) {
      dispatch(restoreSession(userName));
    }
  }, [isAuthenticated, dispatch]);

  const storedUser = sessionStorage.getItem('userName');

  // Если пользователь не аутентифицирован и у нас нет сохранённой сессии — редирект на /login
  if (!isAuthenticated && !storedUser) {
    return <Navigate to="/login" replace />;
  }

  // Если сессия есть в storage, но ещё не восстановлена — ничего не показываем (ждём)
  if (!isAuthenticated && storedUser) {
    return null;
  }

  return <>{children}</>;
};
