import { httpClient } from '../../api/httpClient';

export interface Movie {
  id: string;
  title: string;
  genre: string;
  rating: string;
  duration: string;
  posterUrl: string;
  synopsis: string;
  isNewRelease: boolean;
  formats: string[];
  schedules: string[];
}

// Datos de apoyo (Fallback) si el backend aún no está encendido
const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'NEON VELOCITY',
    genre: 'Acción / Sci-Fi',
    rating: 'PG-13',
    duration: '135 min',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600',
    synopsis: 'Un viaje a través de una metrópolis cibernética en busca de la verdad.',
    isNewRelease: true,
    formats: ['2D', 'IMAX 3D'],
    schedules: ['14:00', '17:30', '21:00'],
  },
  {
    id: '2',
    title: 'THE MASKED SCIENCE',
    genre: 'Misterio',
    rating: '15+',
    duration: '110 min',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600',
    synopsis: 'Experimentos ocultos que desafían la física en un laboratorio abandonado.',
    isNewRelease: false,
    formats: ['2D'],
    schedules: ['16:00', '19:15'],
  },
];

// Servicio para interactuar con la API de películas, encapsulando la lógica de fetch y manejo de errores
export const moviesService = {
  getWeeklyMovies: async (cityId?: string, date?: string): Promise<Movie[]> => {
    try {
      const query = new URLSearchParams();
      if (cityId) query.append('cityId', cityId);
      if (date) query.append('date', date);

      return await httpClient.get<Movie[]>(`/movies/weekly?${query.toString()}`);
    } catch {
      return MOCK_MOVIES;
    }
  },

  // Servicio para obtener las películas próximas a estrenarse, con manejo de errores y fallback a datos de apoyo
  getUpcomingMovies: async (): Promise<Movie[]> => {
    try {
      return await httpClient.get<Movie[]>('/movies/upcoming');
    } catch {
      return MOCK_MOVIES;
    }
  }
};