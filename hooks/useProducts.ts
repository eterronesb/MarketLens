import { useState, useMemo, useEffect } from "react";
import type { Product } from "@/types/product";
import type { ProductFilters } from "@/types/productFilters";
import { filterProducts } from "@/utils/filterProducts";
import { searchProducts } from "@/services/productService";
import { useProductContext } from "@/hooks/useProductContext";

const initialFilters: ProductFilters = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
};

export function useProducts(initialProducts: Product[]) {

  const { updatedProducts, deletedProducts } = useProductContext();

  const [products, setProducts] = useState<Product[]>(initialProducts);

  const [filters, setFilters] =
    useState<ProductFilters>(initialFilters);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasFilters = Object.values(filters).some(
    (value) => value.trim() !== ""
  );

  useEffect(() => {
    if (!hasFilters) return;

    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const results = await searchProducts(
          filters.search,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setProducts(results);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("No se pudieron cargar los productos.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [filters, hasFilters]);


  const filteredProducts = useMemo(() => {
    const productMap = new Map(
      products.map((product) => [product.id, product])
    );

    Object.values(updatedProducts).forEach((product) => {
      if (productMap.has(product.id) || filters.search.trim()) {
        productMap.set(product.id, product);
      }
    });

    const availableProducts = Array.from(productMap.values())
      .filter((product) => !deletedProducts.includes(product.id));

    return filterProducts(availableProducts, filters);
  }, [products, filters, updatedProducts, deletedProducts]);

  function updateFilters(newFilters: ProductFilters) {
    setFilters(newFilters);
    setError(null);
    setLoading(false);

    const isEmpty = Object.values(newFilters).every(
      (value) => value.trim() === ""
    );

    if (isEmpty) {
      setProducts(initialProducts);
    }
  }

  function resetFilters() {
    updateFilters(initialFilters);
  }

  return {
    products,
    setProducts,
    filters,
    updateFilters,
    filteredProducts,
    resetFilters,
    loading,
    error,
  };
}