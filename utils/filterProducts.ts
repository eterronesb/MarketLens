import type { Product } from "@/types/product";
import type { ProductFilters } from "@/types/productFilters";

export function filterProducts(
  products: Product[],
  filters: ProductFilters
): Product[] {
  const search = filters.search.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search);

    const matchesCategory =
      !filters.category || product.category === filters.category;

    const matchesMinPrice =
      !filters.minPrice || product.price >= Number(filters.minPrice);

    const matchesMaxPrice =
      !filters.maxPrice || product.price <= Number(filters.maxPrice);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });
}