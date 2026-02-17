import React from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../service/authService';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const token = authService.getToken();


  // Si no hay token o usuario, redirigir al login
  if (!token) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Si está autenticado, renderizar los children
  return <>{children}</>;
};

export default ProtectedRoute;