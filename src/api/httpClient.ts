// Obtenemos la URL base desde el entorno o usamos la local por defecto
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

// Definimos una interfaz para las opciones de fetch, permitiendo encabezados personalizados
interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

// Función centralizada usando fetch para realizar peticiones HTTP con manejo de errores y autenticación
export const httpClient = {
  async request<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const token = localStorage.getItem('auth_token');

    // Preparamos los encabezados de la petición
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };

    // Si hay token guardado, lo adjuntamos automáticamente
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      // Manejo de errores HTTP
      if (response.status === 429) {
        alert('Has realizado demasiadas solicitudes. Espera un momento antes de reintentar.');
        throw new Error('Rate limit exceeded');
      }

      if (response.status === 401) {
        localStorage.removeItem('auth_token');
      }

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return (await response.json()) as T;
    } catch (error) {
      console.error('Error en la petición:', error);
      throw error;
    }
  },

  // Métodos convenientes para GET y POST, que utilizan la función request centralizada
  get<T>(endpoint: string, headers?: Record<string, string>): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET', headers });
  },

  post<T>(endpoint: string, body: unknown, headers?: Record<string, string>): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
      headers,
    });
  },
};