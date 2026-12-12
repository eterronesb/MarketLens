"use client";

import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import styles from "./ProductList.module.css";

interface ProductListProps {
    initialProducts: Product[];
}

export default function ProductList({ initialProducts }: ProductListProps) {
    return (
        <section className={styles.grid}>
            {initialProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </section>
    );
}
