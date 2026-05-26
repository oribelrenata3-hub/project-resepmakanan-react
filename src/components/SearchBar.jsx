export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <input
      type="text"
      placeholder="Cari makanan..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      className="search-input"
    />
  );
}