// Estructura de los datos capturados en el formulario de registro
export interface RegisterDTO {
  firstName: string;
  lastName: string;
  docType: string;
  docNumber: string;
  email: string;
  password: string;
  termsAccepted: boolean;
}

// Estructura de respuesta del servicio
export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: string; // Puede ser un token u otro dato relevante
}

// DTO para enviar credenciales
export interface LoginDTO {
  email: string;
  password: string;
}

// Estructura de la respuesta del servidor al autenticar
export interface LoginResponse {
  accessToken: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: 'CLIENT' | 'ADMIN';
  };
}