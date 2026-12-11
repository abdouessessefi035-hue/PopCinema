import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import MovieForm from '../components/MovieForm';
import { MovieContext } from '../context/MovieContext';
import './AddMovie.css';

export default function AddMovie() {
  const navigate = useNavigate();
  const { addMovie } = useContext(MovieContext);

  const handleSubmit = async (movie) => {
    await addMovie(movie);
    navigate('/films');
  };

  return (
    <section className="form-page">
      <div className="form-heading"><p className="eyebrow">Nouvelle entree</p><h1>Ajouter un film</h1></div>
      <MovieForm onSubmit={handleSubmit} submitLabel="Ajouter le film" />
    </section>
  );
}