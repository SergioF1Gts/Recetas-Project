import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import RecipeDetail from "./pages/RecipeDetail"; // Importación de la nueva página de detalles
import './index.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            {/* Nueva ruta dinámica para ver el detalle de cada receta por su ID */}
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <footer style={{ textAlign: 'center', padding: '2rem', color: '#666', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} RecetasPro - Proyecto Colaborativo
        </footer>
      </div>
    </Router>
  );
}

export default App;
