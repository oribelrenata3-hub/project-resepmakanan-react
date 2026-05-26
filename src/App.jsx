import { useEffect, useState } from 'react';
import axios from 'axios';

import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import RecipeGrid from './components/RecipeGrid';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import RecipeModal from './components/RecipeModal';

function App() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  const [search, setSearch] =
    useState('');

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState('');

  const [selectedMeal, setSelectedMeal] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchMeals();
  }, []);

  const fetchCategories =
    async () => {
      try {
        const response =
          await axios.get(
            'https://www.themealdb.com/api/json/v1/1/categories.php'
          );

        setCategories(
          response.data.categories
        );
      } catch (error) {
        setError(
          'Gagal mengambil kategori'
        );
      }
    };

  const fetchMeals =
    async () => {
      setLoading(true);

      try {
        const response =
          await axios.get(
            'https://www.themealdb.com/api/json/v1/1/search.php?s='
          );

        setMeals(
          response.data.meals
        );
      } catch (error) {
        setError(
          'Gagal mengambil data makanan'
        );
      } finally {
        setLoading(false);
      }
    };

  const filteredMeals =
    meals.filter((meal) => {
      const matchSearch =
        meal.strMeal
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchCategory =
        selectedCategory === ''
          ? true
          : meal.strCategory ===
            selectedCategory;

      return (
        matchSearch &&
        matchCategory
      );
    });

  return (
    <div className="app-container">
      <Navbar />

      <div className="content-wrapper">
        <div className="filters-container">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <CategoryFilter
            categories={categories}
            selectedCategory={
              selectedCategory
            }
            setSelectedCategory={
              setSelectedCategory
            }
          />
        </div>

        {loading && <Loading />}

        {error && (
          <ErrorMessage
            message={error}
          />
        )}

        {!loading &&
          !error && (
            <RecipeGrid
              meals={
                filteredMeals
              }
              onViewRecipe={setSelectedMeal}
            />
          )}
      </div>

      {selectedMeal && (
        <RecipeModal
          meal={selectedMeal}
          onClose={() => setSelectedMeal(null)}
        />
      )}
    </div>
  );
}

export default App;