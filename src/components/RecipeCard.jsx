export default function RecipeCard({
  meal,
  onViewRecipe,
}) {
  return (
    <div className="recipe-card">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="recipe-card-img"
      />

      <div className="recipe-card-content">
        <h2 className="recipe-card-title">
          {meal.strMeal}
        </h2>

        <button className="recipe-card-btn" onClick={() => onViewRecipe(meal)}>
          Lihat Resep
        </button>
      </div>
    </div>
  );
}