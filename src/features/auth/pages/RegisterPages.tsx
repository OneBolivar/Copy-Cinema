import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../auth.service';

// Página de registro de usuario, con validaciones y manejo de estado
export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  // Estado para capturar todos los campos del formulario
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    docType: 'CC',
    docNumber: '',
    email: '',
    confirmEmail: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false,
  });

  // Estados para manejar mensajes de feedback al usuario
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Maneja los cambios en los campos del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    // Si es checkbox lee "checked", si es texto/select lee "value"
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  // Función de validación con Expresión Regular (Regex) para la contraseña
  const validatePasswordComplexity = (pass: string): boolean => {
    // Mínimo 10 caracteres, al menos 1 mayúscula, 1 minúscula, 1 número y 1 carácter especial (@$!%*?&)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/;
    return passwordRegex.test(pass);
  };

  // Maneja el envío del formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Previene que la página se recargue
    setErrorMsg('');
    setSuccessMsg('');

    // 1. Validación de coincidencia de correos
    if (formData.email !== formData.confirmEmail) {
      setErrorMsg('Los correos electrónicos ingresados no coinciden.');
      return;
    }

    // 2. Validación de coincidencia de contraseñas
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Las contraseñas ingresadas no coinciden.');
      return;
    }

    // 3. Validación de complejidad de la contraseña
    if (!validatePasswordComplexity(formData.password)) {
      setErrorMsg('La contraseña debe tener mínimo 10 caracteres, incluir al menos una mayúscula, una minúscula, un número y un carácter especial (@$!%*?&).');
      return;
    }

    // 4. Validación de términos y condiciones
    if (!formData.termsAccepted) {
      setErrorMsg('Debes aceptar los términos y condiciones para continuar.');
      return;
    }

    setIsSubmitting(true);

    // Creamos el payload que se enviará al servicio de registro
    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      docType: formData.docType,
      docNumber: formData.docNumber,
      email: formData.email,
      password: formData.password,
      termsAccepted: formData.termsAccepted,
    };

    // Llamada al servicio
    const result = await authService.register(payload);
    setIsSubmitting(false);

    if (result.success) {
      // Notificación de cuenta creada exitosamente y envío de email de verificación
      setSuccessMsg('¡Registro exitoso! Te hemos enviado un correo electrónico de verificación. Por favor revisa tu bandeja de entrada para activar tu cuenta.');
    } else {
      setErrorMsg(result.message || 'Error al procesar el registro.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0E1A] text-white flex items-center justify-center p-6">
      <div className="bg-[#16182E] border border-gray-800 p-8 rounded-2xl max-w-xl w-full shadow-2xl">
        <h2 className="text-2xl font-black text-center mb-1">CREAR UNA CUENTA</h2>
        <p className="text-xs text-gray-400 text-center mb-6">Regístrate para comprar tus entradas y combos en Multicine</p>

        {/* Alerta de Error */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-500/20 border border-rose-500/50 text-rose-300 text-xs rounded-xl font-medium">
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Alerta de Éxito */}
        {successMsg && (
          <div className="mb-4 p-4 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs rounded-xl font-medium space-y-2">
            <p>✅ {successMsg}</p>
            <button 
              onClick={() => navigate('/login')}
              className="mt-2 text-xs font-bold underline text-white hover:text-emerald-200"
            >
              Ir a Iniciar Sesión →
            </button>
          </div>
        )}

        {!successMsg && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombres y Apellidos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Nombre *</label>
                <input
                  required
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Ej. Juan"
                  className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Apellidos *</label>
                <input
                  required
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Ej. Pérez"
                  className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
                />
              </div>
            </div>

            {/* Tipo y Número de Documento */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Documento *</label>
                <select
                  name="docType"
                  value={formData.docType}
                  onChange={handleChange}
                  className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
                >
                  <option value="CC">C.C.</option>
                  <option value="CE">C.E.</option>
                  <option value="PASAPORTE">Pasaporte</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-gray-300 block mb-1">Número *</label>
                <input
                  required
                  type="text"
                  name="docNumber"
                  value={formData.docNumber}
                  onChange={handleChange}
                  placeholder="Ej. 1020304050"
                  className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
                />
              </div>
            </div>

            {/* Correo y Confirmación */}
            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">Correo Electrónico *</label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="correo@ejemplo.com"
                className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">Confirmar Correo Electrónico *</label>
              <input
                required
                type="email"
                name="confirmEmail"
                value={formData.confirmEmail}
                onChange={handleChange}
                placeholder="Repite tu correo"
                className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
              />
            </div>

            {/* Contraseña y Confirmación */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Contraseña *</label>
                <input
                  required
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mínimo 10 caracteres"
                  className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Confirmar Contraseña *</label>
                <input
                  required
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repite tu contraseña"
                  className="w-full bg-[#0D0E1A] border border-gray-700 focus:border-purple-500 text-white rounded-xl p-3 text-xs outline-none transition-all"
                />
              </div>
            </div>

            {/* Términos y Condiciones */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="terms"
                name="termsAccepted"
                checked={formData.termsAccepted}
                onChange={handleChange}
                className="w-4 h-4 rounded accent-purple-600"
              />
              <label htmlFor="terms" className="text-xs text-gray-400 cursor-pointer">
                Acepto los <span className="text-purple-400 underline">Términos, Condiciones y Política de Privacidad</span> *
              </label>
            </div>

            {/* Botón de envío */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-purple-900/40"
            >
              {isSubmitting ? 'PROCESANDO REGISTRO...' : 'REGISTRARME'}
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-xs text-gray-400">
          ¿Ya tienes una cuenta?{' '}
          <Link to="/login" className="text-purple-400 font-bold hover:underline">
            Inicia sesión aquí
          </Link>
        </div>
      </div>
    </div>
  );
};