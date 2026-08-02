import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { RegisterPage } from './features/auth/pages/RegisterPages'; // Importación organizada

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/register" element={<RegisterPage />} />
      {/* Las demás rutas... */}
    </Routes>
  );
};