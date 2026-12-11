import { useContext } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { MovieContext } from '../context/MovieContext';
import './Favorites.css';

export default function Favorites() {
  const { movies, favorites, loading, error, loadMovies } = useContext(MovieContext);
  const favoriteMovies = movies.filter((movie) => favorites.includes(String(movie.id)));

  return (
    <section className="favorites-page">
      <div className="page-heading">
        <div><p className="eyebrow">Ma selection</p><h1>Mes favoris</h1></div>
        <span className="movie-count">{favoriteMovies.length} favoris</span>
      </div>

      {loading && <p className="status-message">Chargement des favoris...</p>}
      {error && (
        <div className="error-state">
          <p>{error}</p>
          <button type="button" onClick={loadMovies}>Réessayer</button>
        </div>
      )}
      {!loading && !error && favoriteMovies.length === 0 && (
        <div className="empty-state">
          <span>♡</span>
          <h2>Aucun film favori</h2>
          <p>Ajoutez des films avec le bouton coeur.</p>
          <Link className="primary-button" to="/films">Voir les films</Link>
        </div>
      )}
      {!loading && !error && favoriteMovies.length > 0 && (
        <div className="movie-grid">
          {favoriteMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      )}
    </section>
  );
}
