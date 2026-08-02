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

