import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/pop-cinema-logo.png';
import { MovieContext } from '../context/MovieContext';
import './Navbar.css';

export default function Navbar() {
  const { favoriteCount } = useContext(MovieContext);
  return (
    <header className="navbar">
      <NavLink className="brand" to="/">
        <img src={logo} alt="POP CINEMA" />
      </NavLink>
      <nav>
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/films">Films</NavLink>
        <NavLink to="/favoris">Favoris <b>{favoriteCount}</b></NavLink>
        <NavLink className="nav-add" to="/films/ajouter">+ Ajouter</NavLink>
      </nav>
    </header>
  );
}