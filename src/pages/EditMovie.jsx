import { useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MovieForm from '../components/MovieForm';
import { MovieContext } from '../context/MovieContext';
import './EditMovie.css';

export default function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, loading, editMovie } = useContext(MovieContext);
  const movie = movies.find((item) => String(item.id) === String(id));

  const handleSubmit = async (values) => {
    await editMovie(id, values);
    navigate(`/films/${id}`);
  };

  if (loading) return <p className="status-message">Chargement du film...</p>;
  if (!movie) return <div className="details-empty"><h1>Film introuvable</h1></div>;

  return (
    <section className="form-page">
      <div className="form-heading"><p className="eyebrow">Edition</p><h1>Modifier le film</h1></div>
      <MovieForm initialMovie={movie} onSubmit={handleSubmit} submitLabel="Enregistrer" />
    </section>
  );
}