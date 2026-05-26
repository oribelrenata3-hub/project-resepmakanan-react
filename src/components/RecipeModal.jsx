export default function RecipeModal({ meal, onClose }) {
  // Extract ingredients that are not empty
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients.push(
        `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
      );
    } else {
      break;
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
        
        <div className="modal-header">
          <h2 className="modal-title">{meal.strMeal}</h2>
          <span className="modal-category">{meal.strCategory} | {meal.strArea}</span>
        </div>
        
        <div className="modal-body">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="modal-img" />
          
          <div className="modal-info">
            <h3>Bahan-bahan:</h3>
            <ul className="modal-ingredients">
              {ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            
            <h3>Instruksi:</h3>
            <p className="modal-instructions">{meal.strInstructions}</p>
            
            {meal.strYoutube && (
              <a 
                href={meal.strYoutube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="modal-youtube-btn"
              >
                🎥 Tonton di YouTube
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
