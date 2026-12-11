import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { MovieContext } from '../context/MovieContext';
import './MovieCard.css';

export default function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useContext(MovieContext);
  const favorite = isFavorite(movie.id);

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        <img src={movie.affiche} alt={`Affiche de ${movie.titre}`} />
        <button
          className={`favorite-button${favorite ? ' active' : ''}`}
          type="button"
          aria-label={favorite ? `Retirer ${movie.titre} des favoris` : `Ajouter ${movie.titre} aux favoris`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(movie.id)}
        >
          {favorite ? '♥' : '♡'}
        </button>
        <span className="rating">★ {Number(movie.note).toFixed(1)}</span>
      </div>
      <div className="movie-card-body">
        <p className="genre">{movie.genre}</p>
        <h3>{movie.titre}</h3>
        <p className="year">{movie.annee} · {movie.duree} min</p>
        <Link className="details-link" to={`/films/${movie.id}`}>
          Voir les details <span>→</span>
        </Link>
      </div>
    </article>
  );
}