import React from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../auth.service';

// Página de perfil de usuario, mostrando información y opción de cerrar sesión
export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  // Función para manejar el cierre de sesión
  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0D0E1A] text-white flex flex-col items-center justify-center p-6 text-center">
        <p className="text-sm text-gray-400 mb-4">No has iniciado sesión.</p>
        <button
          onClick={() => navigate('/login')}
          className="px-6 py-2.5 bg-purple-600 font-bold text-xs rounded-xl"
        >
          Ir a Iniciar Sesión
        </button>
      </div>
    );
  }

  
  return (
    <div className="min-h-screen bg-[#0D0E1A] text-white p-6">
      <div className="max-w-xl mx-auto bg-[#16182E] border border-gray-800 p-8 rounded-2xl shadow-2xl">
        <h1 className="text-2xl font-black mb-6">MI PERFIL</h1>

        <div className="space-y-4 mb-8 text-xs">
          <div className="p-4 bg-[#0D0E1A] rounded-xl border border-gray-800">
            <span className="text-gray-400 block mb-1">Nombre Completo</span>
            <p className="text-sm font-bold text-white">{user.firstName} {user.lastName}</p>
          </div>

          <div className="p-4 bg-[#0D0E1A] rounded-xl border border-gray-800">
            <span className="text-gray-400 block mb-1">Correo Electrónico</span>
            <p className="text-sm font-bold text-white">{user.email}</p>
          </div>

          <div className="p-4 bg-[#0D0E1A] rounded-xl border border-gray-800">
            <span className="text-gray-400 block mb-1">Rol de Usuario</span>
            <span className="px-2.5 py-1 bg-purple-600/30 text-purple-400 font-bold rounded-md uppercase">
              {user.role || 'CLIENT'}
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full py-3 bg-rose-600/20 border border-rose-500/40 hover:bg-rose-600 text-rose-300 hover:text-white font-bold rounded-xl text-xs transition-all"
        >
           Cerrar Sesión
        </button>
      </div>
    </div>
  );
};