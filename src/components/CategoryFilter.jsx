export default function CategoryFilter({
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <select
      value={selectedCategory}
      onChange={(e) =>
        setSelectedCategory(e.target.value)
      }
      className="category-select"
    >
      <option value="">
        Semua Kategori
      </option>

      {categories.map((category) => (
        <option
          key={category.idCategory}
          value={category.strCategory}
        >
          {category.strCategory}
        </option>
      ))}
    </select>
  );
}