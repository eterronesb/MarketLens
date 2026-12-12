"use client";

import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

interface ProductListProps {
    initialProducts: Product[];
}

export default function ProductList({ initialProducts }: ProductListProps) {
    return (
        <section>
            {initialProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </section>
    );
}
