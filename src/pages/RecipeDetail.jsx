import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipes"; // Corregido: era una exportación nombrada
import "./RecipeDetail.css";

const RecipeDetail = () => {
  const { id } = useParams(); // Obtenemos el ID de la URL (ej. /recipe/52772)
  const { getRecipeById } = useRecipes();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Función asíncrona para traer los datos de la receta al cargar el componente
    const fetchRecipe = async () => {
      setLoading(true);
      const data = await getRecipeById(id);
      setRecipe(data);
      setLoading(false);
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!recipe) {
    return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>No se encontró la receta</h2>;
  }

  // La API de TheMealDB devuelve los ingredientes en propiedades separadas (strIngredient1...20)
  // Aquí los agrupamos en un array para poder iterarlos fácilmente.
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({
        ingredient,
        measure,
      });
    }
  }

  return (
    <div className="recipe-detail container">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="detail-image"
      />

      <div className="detail-content">
        <h1>{recipe.strMeal}</h1>

        <p className="category">
          <strong>Categoría:</strong> {recipe.strCategory} | <strong>Origen:</strong> {recipe.strArea}
        </p>

        <h2>Ingredientes</h2>
        <ul className="ingredients-list">
          {ingredients.map((item, index) => (
            <li key={index}>
              <span>{item.measure}</span> {item.ingredient}
            </li>
          ))}
        </ul>

        <h2>Instrucciones de Preparación</h2>
        <div className="instructions">
          {/* Dividimos las instrucciones por puntos para crear una lista de pasos */}
          {recipe.strInstructions
            .split(".")
            .filter(step => step.trim().length > 0)
            .map((step, index) => (
              <p key={index} className="instruction-step">
                <span className="step-number">{index + 1}</span> {step.trim()}.
              </p>
            ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;