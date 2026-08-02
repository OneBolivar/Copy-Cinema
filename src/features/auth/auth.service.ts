import { httpClient } from '../../api/httpClient';
import type { RegisterDTO, AuthResponse } from './interfaces/auth.interface';

export const authService = {
  // Función para enviar los datos de registro al backend
  register: async (userData: RegisterDTO): Promise<AuthResponse> => {
    try {
      // Hacemos una petición POST al endpoint de registro
      const response = await httpClient.post<AuthResponse>('/auth/register', userData);
      
      // Retornamos la respuesta del backend, que debería cumplir con la interfaz AuthResponse
      return response; 
      
    } catch (error: unknown) {
      // Capturamos el error y lo manejamos adecuadamente
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      
      // NOTA: Asegúrate de que tu interfaz AuthResponse permita campos de error 
      // o estructura de fallo (ej. success: false, message: string).
      return {
        success: false,
        message: errorMessage || 'Error al intentar registrar la cuenta. Inténtalo de nuevo.'
      } as unknown as AuthResponse;
    }
  }
};
