// Define el contrato de datos para una película
export interface Movie {
  id: string;
  title: string;
  genre: string;
  duration: string;
  rating: number;
  posterUrl: string;
  synopsis: string;
  isNewRelease?: boolean;
}