import type { ProductFilters as Filters } from "@/types/productFilters";
import styles from "./ProductFilters.module.css";

interface ProductFiltersProps {
  filters: Filters;
  categories: string[];
  onChange: (filters: Filters) => void;
  onReset: () => void;
}

export default function ProductFilters({
  filters,
  categories,
  onChange,
  onReset,
}: ProductFiltersProps) {
  function handleChange(field: keyof Filters, value: string) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <section className={styles.filters}>
      <input
        type="search"
        placeholder="Buscar productos..."
        arial-label="Buscar productos"
        value={filters.search}
        onChange={(e) => handleChange('search', e.target.value)}
      />
      <select
        aria-label="Filtrar por categoría"
        value={filters.category}
        onChange={(e) => handleChange('category', e.target.value)}
        >
          <option value="">Todas las categorías</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <input
            type="number"
            placeholder="Precio mínimo"
            aria-label="Precio mínimo"
            min={0}
            step={0.01}
            value={filters.minPrice}
            onChange={(e) => handleChange('minPrice', e.target.value)}
        />
        <input
            type="number"
            placeholder="Precio máximo"
            aria-label="Precio máximo"
            min={0}
            step={0.01}
            value={filters.maxPrice}
            onChange={(e) => handleChange('maxPrice', e.target.value)}
        />
        <button type="button" onClick={onReset}>
          Restablecer filtros
        </button>
    </section>
  );
}