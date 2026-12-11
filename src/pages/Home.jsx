import { Link } from 'react-router-dom';
import logo from '../assets/pop-cinema-logo.png';
import './Home.css';

export default function Home() {
  return (
    <section className="home-page">
      <div className="home-content">
        <p className="eyebrow">Votre cinema, partout</p>
        <h1>Entrez dans le monde du <span>cinema.</span></h1>
        <p className="home-description">
          Explorez une selection de films, organisez votre catalogue et retrouvez vos
          coups de coeur en quelques clics.
        </p>
        <Link className="primary-button" to="/films">Decouvrir les films <b>→</b></Link>
      </div>
      <div className="home-art" aria-hidden="true">
        <div className="logo-badge"><img src={logo} alt="" /></div>
      </div>
    </section>
  );
}