import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../auth.service';

// Página de inicio de sesión, con validaciones y manejo de estado
export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Maneja el envío del formulario de inicio de sesión
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    // Llamamos al servicio de autenticación para iniciar sesión
    const result = await authService.login({ email, password });
    setIsSubmitting(false);

    if (result.success) {
      // Redirige al inicio/cartelera una vez iniciada la sesión
      navigate('/');
    } else {
      setErrorMsg(result.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0E1A] text-white flex items-center justify-center p-6">
      <div className="bg-[#16182E] border border-gray-800 p-8 rounded-2xl max-w-md w-full shadow-2xl">
        <h2 className="text-2xl font-black text-center mb-1">INICIAR SESIÓN</h2>
        <p className="text-xs text-gray-400 text-center mb-6">Ingresa con tus credenciales para acceder a Multicine</p>

        {/* Alerta de Error */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-500/20 border border-rose-500/50 text-rose-300 text-xs rounded-xl font-medium">
            ⚠️ {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-300 block mb-1">Correo Electrónico *</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-300 block mb-1">Contraseña *</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-purple-900/40"
          >
            {isSubmitting ? 'INGRESANDO...' : 'INICIAR SESIÓN'}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-400 space-y-2">
          <p>
            ¿Aún no tienes cuenta?{' '}
            <Link to="/register" className="text-purple-400 font-bold hover:underline">
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};