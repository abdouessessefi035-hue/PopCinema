import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import { MovieProvider } from './context/MovieContext';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';
import AddMovie from './pages/AddMovie';
import EditMovie from './pages/EditMovie';
import NotFound from './pages/NotFound';
import Favorites from './pages/Favorites';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <MovieProvider>
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/films" element={<Movies />} />
            <Route path="/favoris" element={<Favorites />} />
            <Route path="/films/ajouter" element={<AddMovie />} />
            <Route path="/films/modifier/:id" element={<EditMovie />} />
            <Route path="/films/:id" element={<MovieDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </MovieProvider>
    </BrowserRouter>
  );
}
