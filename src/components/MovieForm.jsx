import { useState } from 'react';
import './MovieForm.css';

const emptyMovie = {
  titre: '',
  realisateur: '',
  genre: '',
  annee: '',
  duree: '',
  note: '',
  affiche: '',
};

const genres = [
  'Action',
  'Animation',
  'Aventure',
  'Comedie',
  'Drame',
  'Fantastique',
  'Horreur',
  'Romance',
  'Science-fiction',
  'Thriller',
];

export default function MovieForm({ initialMovie, onSubmit, submitLabel }) {
  const [values, setValues] = useState(initialMovie ? {
    titre: initialMovie.titre ?? '',
    realisateur: initialMovie.realisateur ?? '',
    genre: initialMovie.genre ?? '',
    annee: initialMovie.annee ?? '',
    duree: initialMovie.duree ?? '',
    note: initialMovie.note ?? '',
    affiche: initialMovie.affiche ?? '',
  } : emptyMovie);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const nextErrors = {};
    const currentYear = new Date().getFullYear();

    if (!values.titre.trim()) nextErrors.titre = 'Le titre est obligatoire.';
    if (!values.realisateur.trim()) nextErrors.realisateur = 'Le realisateur est obligatoire.';
    if (!values.genre) nextErrors.genre = 'Selectionnez un genre.';

    const year = Number(values.annee);
    if (!Number.isInteger(year) || year < 1888 || year > currentYear) {
      nextErrors.annee = `L'annee doit etre comprise entre 1888 et ${currentYear}.`;
    }

    if (!Number.isInteger(Number(values.duree)) || Number(values.duree) <= 0) {
      nextErrors.duree = 'La duree doit etre strictement positive.';
    }

    if (!Number.isFinite(Number(values.note)) || Number(values.note) < 0 || Number(values.note) > 10) {
      nextErrors.note = 'La note doit etre comprise entre 0 et 10.';
    }

    try {
      const url = new URL(values.affiche);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
    } catch {
      nextErrors.affiche = "Entrez une URL d'image valide.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit({
        titre: values.titre.trim(),
        realisateur: values.realisateur.trim(),
        genre: values.genre,
        annee: Number(values.annee),
        duree: Number(values.duree),
        note: Number(values.note),
        affiche: values.affiche.trim(),
      });
    } catch (error) {
      setSubmitError(error.message || 'Une erreur est survenue.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label>
          <span>Titre *</span>
          <input name="titre" value={values.titre} onChange={handleChange} />
          {errors.titre && <small>{errors.titre}</small>}
        </label>

        <label>
          <span>Realisateur *</span>
          <input name="realisateur" value={values.realisateur} onChange={handleChange} />
          {errors.realisateur && <small>{errors.realisateur}</small>}
        </label>

        <label>
          <span>Genre *</span>
          <select name="genre" value={values.genre} onChange={handleChange}>
            <option value="">Selectionnez un genre</option>
            {genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
          </select>
          {errors.genre && <small>{errors.genre}</small>}
        </label>

        <label>
          <span>Annee *</span>
          <input name="annee" type="number" value={values.annee} onChange={handleChange} />
          {errors.annee && <small>{errors.annee}</small>}
        </label>

        <label>
          <span>Duree (minutes) *</span>
          <input name="duree" type="number" value={values.duree} onChange={handleChange} />
          {errors.duree && <small>{errors.duree}</small>}
        </label>

        <label>
          <span>Note / 10 *</span>
          <input name="note" type="number" min="0" max="10" step="0.1" value={values.note} onChange={handleChange} />
          {errors.note && <small>{errors.note}</small>}
        </label>

        <label className="full-field">
          <span>Affiche (URL) *</span>
          <input name="affiche" type="url" value={values.affiche} onChange={handleChange} />
          {errors.affiche && <small>{errors.affiche}</small>}
        </label>
      </div>

      {submitError && <p className="form-error">{submitError}</p>}
      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? 'Enregistrement...' : submitLabel}
      </button>
    </form>
  );
}
