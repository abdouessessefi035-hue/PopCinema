import { useContext, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { MovieContext } from '../context/MovieContext';
import './MovieDetails.css';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, loading, deleteMovie, isFavorite, toggleFavorite } = useContext(MovieContext);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const movie = movies.find((item) => String(item.id) === String(id));
  const favorite = movie ? isFavorite(movie.id) : false;

  if (loading) {
    return <p className="status-message">Chargement du film...</p>;
  }

  const handleDelete = async () => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce film ?')) return;
    setDeleting(true);
    setError('');
    try {
      await deleteMovie(id);
      navigate('/films');
    } catch (deleteError) {
      setError(deleteError.message);
      setDeleting(false);
    }
  };

  if (!movie) {
    return (
      <div className="details-empty">
        <p className="eyebrow">Erreur 404</p>
        <h1>Film introuvable</h1>
        <Link className="primary-button" to="/films">Retour aux films</Link>
      </div>
    );
  }

  return (
    <section className="details-page">
      <Link className="back-link" to="/films">← Retour aux films</Link>
      {error && <p className="form-error">{error}</p>}
      <div className="details-card">
        <div className="details-poster">
          <img src={movie.affiche} alt={`Affiche de ${movie.titre}`} />
        </div>
        <div className="details-info">
          <p className="genre">{movie.genre}</p>
          <h1>{movie.titre}</h1>
          <div className="details-rating"><span>★</span> {Number(movie.note).toFixed(1)} <small>/ 10</small></div>
          <dl>
            <div><dt>Realisateur</dt><dd>{movie.realisateur}</dd></div>
            <div><dt>Annee</dt><dd>{movie.annee}</dd></div>
            <div><dt>Duree</dt><dd>{movie.duree} minutes</dd></div>
          </dl>
          <div className="details-actions">
            <Link className="primary-button" to={`/films/modifier/${movie.id}`}>Modifier</Link>
            <button
              className={`detail-favorite${favorite ? ' active' : ''}`}
              type="button"
              aria-pressed={favorite}
              onClick={() => toggleFavorite(movie.id)}
            >
              {favorite ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris'}
            </button>
            <button className="danger-button" type="button" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Suppression...' : 'Supprimer'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}