import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found">
      <p>404</p>
      <h1>Page introuvable</h1>
      <span>Cette page a pris des vacances.</span>
      <Link className="primary-button" to="/">Retour a l'accueil</Link>
    </section>
  );
}