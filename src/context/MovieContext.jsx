import { createContext, useCallback, useEffect, useState } from 'react';
import { movieService } from '../services/movieService';

export const MovieContext = createContext(null);

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('pop-cinema-favorites'));
      return Array.isArray(saved) ? saved.map(String) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('pop-cinema-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await movieService.getAll();
      setMovies(Array.isArray(data) ? data : []);
    } catch (loadError) {
      setError(loadError.message || 'Impossible de charger les films.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  const addMovie = async (movie) => {
    const created = await movieService.create(movie);
    setMovies((current) => [...current, created]);
    return created;
  };

  const editMovie = async (id, movie) => {
    const updated = await movieService.update(id, movie);
    setMovies((current) => current.map((item) => (
      String(item.id) === String(id) ? { ...item, ...updated } : item
    )));
    return updated;
  };

  const deleteMovie = async (id) => {
    await movieService.remove(id);
    setMovies((current) => current.filter((item) => String(item.id) !== String(id)));
    setFavorites((current) => current.filter((movieId) => movieId !== String(id)));
  };

  const toggleFavorite = (id) => {
    const movieId = String(id);
    setFavorites((current) => (
      current.includes(movieId)
        ? current.filter((item) => item !== movieId)
        : [...current, movieId]
    ));
  };

  const isFavorite = (id) => favorites.includes(String(id));

  return (
    <MovieContext.Provider value={{
      movies,
      loading,
      error,
      loadMovies,
      favorites,
      favoriteCount: favorites.length,
      toggleFavorite,
      isFavorite,
      addMovie,
      editMovie,
      deleteMovie,
    }}>
      {children}
    </MovieContext.Provider>
  );
}