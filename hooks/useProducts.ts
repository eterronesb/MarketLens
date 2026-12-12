import { useState, useMemo } from "react";
import type { Product } from "@/types/product";
import type { ProductFilters } from "@/types/productFilters";
import { filterProducts } from "@/utils/filterProducts";

const initialFilters: ProductFilters = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
};

export function useProducts(initialProducts: Product[]) {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const [filters, setFilters] =
    useState<ProductFilters>(initialFilters);

  const categories = useMemo(() => {
    return [...new Set(initialProducts.map((product) => product.category))]
      .sort();
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    return filterProducts(products, filters);
  }, [products, filters]);

  function resetFilters() {
    setFilters(initialFilters);
  }

  return {
    products,
    setProducts,
    filters,
    setFilters,
    categories,
    filteredProducts,
    resetFilters,
  };
}