import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@pages/LoginPage';
import { ProtectedRoute } from './ProtectedRoute';
import { ChatPage } from '@pages/ChatPage';
import { NotFoundPage } from '@pages/NotFoundPage';
import { useSelector } from 'react-redux';
import { RootState } from './store';

export const Router = () => {
  const isAuthenticated = useSelector((s: RootState) => s.auth.isAuthenticated);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/room/:roomId"
          element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={isAuthenticated ? <NotFoundPage /> : <Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
