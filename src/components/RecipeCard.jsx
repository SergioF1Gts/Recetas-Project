import React from 'react';
import { Heart } from 'lucide-react';
import './RecipeCard.css';

const RecipeCard = ({ recipe, isFavorite, onToggleFavorite }) => {
  return (
    <div className="recipe-card">
      <div className="recipe-image">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} loading="lazy" />
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(recipe);
          }}
        >
          <Heart fill={isFavorite ? 'currentColor' : 'none'} size={20} />
        </button>
      </div>
      <div className="recipe-info">
        <h3>{recipe.strMeal}</h3>
        <p className="category">{recipe.strCategory || 'Receta'}</p>
        <button className="view-btn">Ver Detalles</button>
      </div>
    </div>
  );
};

export default RecipeCard;
