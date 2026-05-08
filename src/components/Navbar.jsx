import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Heart, Home } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <UtensilsCrossed size={32} />
          <span>RecetasPro</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            <Home size={20} />
            <span>Inicio</span>
          </Link>
          <Link to="/favorites" className="nav-link">
            <Heart size={20} />
            <span>Favoritos</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
