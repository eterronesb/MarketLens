"use client";

import type { Product } from "@/types/product";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";
import styles from "./ProductList.module.css";

interface ProductListProps {
  initialProducts: Product[];
}

export default function ProductList({
  initialProducts,
}: ProductListProps) {
  const {
    filters,
    updateFilters,
    categories,
    filteredProducts,
    resetFilters,
    loading,
    error,
  } = useProducts(initialProducts);

  return (
    <section>
      <ProductFilters
        filters={filters}
        categories={categories}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {loading && (
        <p className={styles.loading}>Cargando productos...</p>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <p className={styles.results}>
            Productos encontrados: {filteredProducts.length}
          </p>

          {filteredProducts.length === 0 ? (
            <p className={styles.empty}>
              No se han encontrado productos.
            </p>
          ) : (
            <div className={styles.grid}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}