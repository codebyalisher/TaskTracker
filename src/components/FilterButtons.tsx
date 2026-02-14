type Filter = "all" | "active" | "completed";

interface FilterButtonsProps {
  current: Filter;
  onChange: (filter: Filter) => void;
}

const filters: Filter[] = ["all", "active", "completed"];

function FilterButtons({ current, onChange }: FilterButtonsProps) {
  return (
    <div className="filter-buttons">
      {filters.map((filter) => (
        <button
          key={filter}
          className={`filter-btn ${current === filter ? "active" : ""}`}
          onClick={() => onChange(filter)}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
