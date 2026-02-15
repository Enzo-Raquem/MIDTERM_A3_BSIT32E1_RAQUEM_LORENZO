const categories = ["all", "sweet", "funny", "dark", "sarcastic"];

export default function FilterBar({ currentCategory, onFilterChange }) {
  return (
    <div>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onFilterChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
