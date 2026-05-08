import React from 'react';
import { Link } from 'react-router-dom'; // Nuevo: importado para navegación
import { Heart } from 'lucide-react';
import './RecipeCard.css';

const RecipeCard = ({ recipe, isFavorite, onToggleFavorite }) => {
  return (
    // Se envuelve la tarjeta en un Link para navegar a la página de detalles
    // usando el ID único de la receta de la API.
    <Link to={`/recipe/${recipe.idMeal}`} className="recipe-card-link">
      <div className="recipe-card">
        <div className="recipe-image">
          <img src={recipe.strMealThumb} alt={recipe.strMeal} loading="lazy" />
          <button
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={(e) => {
              // IMPORTANTE: e.preventDefault() evita que al dar click en el corazón 
              // se dispare la navegación del Link hacia los detalles.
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
    </Link>
  );
};

export default RecipeCard;
