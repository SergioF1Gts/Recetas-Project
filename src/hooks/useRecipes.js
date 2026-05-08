import { useState, useCallback } from 'react';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const useRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchRecipes = useCallback(async (query) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${BASE_URL}/search.php?s=${query}`);
      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError('Error al buscar recetas');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const getRecipesByCategory = useCallback(async (category) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError('Error al filtrar por categoría');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const getRecipeById = useCallback(async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
      const data = await response.json();
      return data.meals ? data.meals[0] : null;
    } catch (err) {
      setError('Error al obtener el detalle');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { recipes, loading, error, searchRecipes, getRecipesByCategory, getRecipeById };
};
