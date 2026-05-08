import React from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import RecipeCard from '../components/RecipeCard';
import './Home.css'; // Reusamos estilos de la grilla

const Favorites = () => {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const toggleFavorite = (recipe) => {
    setFavorites(favorites.filter(fav => fav.idMeal !== recipe.idMeal));
  };

  return (
    <div className="favorites-page container">
      <header className="hero">
        <h1>Tus Recetas Favoritas</h1>
        <p>Aquí tienes guardadas tus mejores opciones culinarias.</p>
      </header>

      <div className="recipe-grid">
        {favorites.map(recipe => (
          <RecipeCard 
            key={recipe.idMeal} 
            recipe={recipe} 
            isFavorite={true}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {favorites.length === 0 && (
        <div className="no-results">Aún no tienes favoritos guardados. ¡Explora y agrega algunos!</div>
      )}
    </div>
  );
};

export default Favorites;
