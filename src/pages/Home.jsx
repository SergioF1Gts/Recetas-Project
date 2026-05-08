import React, { useEffect } from 'react';
import { useRecipes } from '../hooks/useRecipes';
import { useLocalStorage } from '../hooks/useLocalStorage';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import './Home.css';

const Home = () => {
  const { recipes, loading, error, searchRecipes } = useRecipes();
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  useEffect(() => {
    // Carga inicial
    searchRecipes('');
  }, [searchRecipes]);

  const toggleFavorite = (recipe) => {
    const isFavorite = favorites.some(fav => fav.idMeal === recipe.idMeal);
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.idMeal !== recipe.idMeal));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  return (
    <div className="home-page container">
      <header className="hero">
        <h1>Encuentra tu próxima comida favorita</h1>
        <p>Busca entre miles de recetas deliciosas de todo el mundo.</p>
        <SearchBar onSearch={searchRecipes} />
      </header>

      {loading && <div className="loader">Cargando recetas...</div>}
      {error && <div className="error">{error}</div>}

      <div className="recipe-grid">
        {recipes.map(recipe => (
          <RecipeCard 
            key={recipe.idMeal} 
            recipe={recipe} 
            isFavorite={favorites.some(fav => fav.idMeal === recipe.idMeal)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {!loading && recipes.length === 0 && (
        <div className="no-results">No se encontraron recetas. Intenta con otra palabra.</div>
      )}
    </div>
  );
};

export default Home;
