import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importamos solo lo que YA existe en tu carpeta auth
import { RegisterPage } from './features/auth/pages/RegisterPage'; // Con 's' como está en tu árbol de carpetas
import { LoginPage } from './features/auth/pages/LoginPage';
import { ProfilePage } from './features/auth/pages/ProfilePage';

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* Rutas activas de autenticación */}
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
};