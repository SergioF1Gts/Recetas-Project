import React, { useEffect, useState } from 'react'; // Agregado useState para filtros
import { useRecipes } from '../hooks/useRecipes';
import { useLocalStorage } from '../hooks/useLocalStorage';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import SkeletonCard from '../components/SkeletonCard'; // Nuevo: componente de carga skeleton
import { Link } from "react-router-dom"; // Importado para navegación (usado en RecipeCard)
import './Home.css';

const Home = () => {
  const { recipes, loading, error, searchRecipes } = useRecipes();
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  // Nuevos estados para filtros de categoría e ingrediente
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedIngredient, setSelectedIngredient] = useState("");

  useEffect(() => {
    // Carga inicial de recetas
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

  // Lógica de filtrado local: se aplican los filtros sobre el array de recetas ya cargado.
  const filteredRecipes = recipes.filter((recipe) => {
    // Si no hay categoría seleccionada, todos pasan. Si hay una, debe coincidir.
    const categoryMatch =
      !selectedCategory ||
      recipe.strCategory === selectedCategory;

    // Filtro por ingrediente principal (basado en la propiedad strIngredient1)
    const ingredientMatch =
      !selectedIngredient ||
      recipe.strIngredient1 === selectedIngredient;

    return categoryMatch && ingredientMatch;
  });

  return (
    <div className="home-page container">
      <header className="hero">
        <h1>Encuentra tu próxima comida favorita</h1>
        <p>Busca entre miles de recetas deliciosas de todo el mundo.</p>
        <SearchBar onSearch={searchRecipes} />
      </header>

      {/* Selectores de filtrado: actualizan el estado local para disparar el re-renderizado */}
      <div className="filters">
        <select
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Todas las categorías</option>
          <option value="Seafood">Seafood</option>
          <option value="Beef">Beef</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Chicken">Chicken</option>
          <option value="Dessert">Dessert</option>
        </select>

        <select
          onChange={(e) => setSelectedIngredient(e.target.value)}
        >
          <option value="">Ingrediente principal</option>
          <option value="Chicken">Chicken</option>
          <option value="Salmon">Salmon</option>
          <option value="Beef">Beef</option>
          <option value="Rice">Rice</option>
          <option value="Egg">Egg</option>
        </select>
      </div>

      {/* Uso de SkeletonCard: mejora la experiencia de usuario (UX) mostrando una animación de carga */}
      {loading && (
        <div className="recipe-grid">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}
      
      {error && <div className="error">{error}</div>}

      <div className="recipe-grid">
        {/* Renderizamos solo las recetas que cumplen con los filtros seleccionados */}
        {filteredRecipes.map(recipe => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            isFavorite={favorites.some(fav => fav.idMeal === recipe.idMeal)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {!loading && filteredRecipes.length === 0 && (
        <div className="no-results">No se encontraron recetas con esos filtros. Intenta con otra búsqueda.</div>
      )}
    </div>
  );
};

export default Home;
