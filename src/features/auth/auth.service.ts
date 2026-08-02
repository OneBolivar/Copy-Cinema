import { httpClient } from '../../api/httpClient';
import type { RegisterDTO, AuthResponse, LoginDTO, LoginResponse } from './interfaces/auth.interface';

export const authService = {
  // 1. Registro de usuario (El código exacto que ya corregiste)
  register: async (userData: RegisterDTO): Promise<AuthResponse> => {
    try {
      const response = await httpClient.post<AuthResponse>('/auth/register', userData);
      return response; 
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      return {
        success: false,
        message: errorMessage || 'Error al intentar registrar la cuenta. Inténtalo de nuevo.'
      } as unknown as AuthResponse;
    }
  },

  // 2. HU-FE-007: Inicio de sesión (AÑADIR ESTA FUNCIÓN)
  login: async (credentials: LoginDTO): Promise<AuthResponse> => {
    try {
      const response = await httpClient.post<LoginResponse>('/auth/login', credentials);
      
      // Si recibimos un token válido, lo guardamos en el almacenamiento local
      if (response && response.accessToken) {
        localStorage.setItem('auth_token', response.accessToken);
        localStorage.setItem('user_info', JSON.stringify(response.user));
      }

      return {
        success: true,
        message: 'Sesión iniciada correctamente',
        data: response
      } as unknown as AuthResponse;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Credenciales inválidas o error de conexión';
      
      return {
        success: false,
        message: errorMessage
      } as unknown as AuthResponse;
    }
  },

  // 3. HU-FE-008: Cerrar Sesión (AÑADIR ESTA FUNCIÓN)
  logout: (): void => {
    // Borramos datos de sesión del navegador
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
  },

  // 4. Obtener usuario actual desde localStorage (AÑADIR ESTA FUNCIÓN)
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user_info');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }
};