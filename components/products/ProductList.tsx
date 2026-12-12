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
    setFilters,
    categories,
    filteredProducts,
    resetFilters,
  } = useProducts(initialProducts);

  return (
    <section>
      <ProductFilters
        filters={filters}
        categories={categories}
        onChange={setFilters}
        onReset={resetFilters}
      />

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
    </section>
  );
}