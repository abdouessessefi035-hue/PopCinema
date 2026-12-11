import { useContext, useState } from 'react';
import { MovieContext } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';
import './Movies.css';

export default function Movies() {
  const { movies, loading, error, loadMovies } = useContext(MovieContext);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Tous');

  const genres = ['Tous'];
  movies.forEach((movie) => {
    if (movie.genre && !genres.includes(movie.genre)) {
      genres.push(movie.genre);
    }
  });

  const filteredMovies = movies.filter((movie) => (
    movie.titre?.toLowerCase().includes(search.toLowerCase())
    && (genre === 'Tous' || movie.genre === genre)
  ));

  return (
    <section className="movies-page">
      <div className="page-heading">
        <div><p className="eyebrow">Catalogue</p><h1>Tous les films</h1></div>
        <span className="movie-count">{movies.length} films</span>
      </div>
      <div className="filters">
        <label className="search-field">
          <span>⌕</span>
          <input type="search" placeholder="Rechercher un titre..." value={search}
            onChange={(event) => setSearch(event.target.value)} />
        </label>
        <select value={genre} onChange={(event) => setGenre(event.target.value)}>
          {genres.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>

      {loading && <p className="status-message">Chargement des films...</p>}
      {error && (
        <div className="error-state">
          <p>{error}</p>
          <button type="button" onClick={loadMovies}>Réessayer</button>
        </div>
      )}
      {!loading && !error && filteredMovies.length === 0 && (
        <div className="empty-state"><span>🎬</span><h2>Aucun film trouve</h2><p>Essayez une autre recherche ou un autre genre.</p></div>
      )}
      {!loading && !error && (
        <div className="movie-grid">
          {filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      )}
    </section>
  );
}