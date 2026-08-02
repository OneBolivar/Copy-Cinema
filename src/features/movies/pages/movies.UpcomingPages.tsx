import React, { useState, useEffect } from 'react';
import { moviesService, type Movie } from '../movies.service';

// Página de próximos estrenos, mostrando una lista de películas con opción de notificación
export const UpcomingPage: React.FC = () => {
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [notifiedIds, setNotifiedIds] = useState<string[]>([]);

// useEffect para cargar las películas próximas al montar el componente, con manejo de estado de carga
  useEffect(() => {
    moviesService.getUpcomingMovies().then((data) => {
      setUpcomingMovies(data);
      setLoading(false);
    });
  }, []);

// Función para manejar la acción de "Notificarme", verificando si el usuario está autenticado y actualizando el estado de notificaciones
  const handleNotifyMe = (movieId: string) => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      alert('Debes iniciar sesión para registrar una notificación.');
      return;
    }
    setNotifiedIds(prev => [...prev, movieId]);
    alert('¡Te notificaremos tan pronto abramos la preventa!');
  };

  // Renderizado de la página con manejo de estado de carga y visualización de películas
  return (
    <div className="min-h-screen bg-[#0D0E1A] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-black mb-2">PRÓXIMOS ESTRENOS</h1>
        <p className="text-xs text-gray-400 mb-8">Conoce los lanzamientos que están por llegar a la pantalla grande.</p>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 bg-[#16182E] rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingMovies.map((movie) => {
              const isNotified = notifiedIds.includes(movie.id);
              return (
                <div key={movie.id} className="bg-[#16182E] border border-gray-800 rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <img src={movie.posterUrl} alt={movie.title} className="w-full h-64 object-cover rounded-xl mb-4" />
                    <span className="text-[10px] bg-purple-600/30 text-purple-400 px-2.5 py-1 rounded-md font-bold uppercase">
                      Próximamente
                    </span>
                    <h3 className="text-xl font-bold mt-2">{movie.title}</h3>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">{movie.synopsis}</p>
                  </div>

                  <button
                    disabled={isNotified}
                    onClick={() => handleNotifyMe(movie.id)}
                    className="mt-6 w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-800 text-white font-bold text-xs rounded-xl transition-all"
                  >
                    {isNotified ? '✓ Notificación Activada' : '🔔 Notificarme'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};