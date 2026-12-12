"use client";

import { Product } from "@/types/product";

interface ProductListProps {
    initialProducts: Product[];
}

export default function ProductList({ initialProducts }: ProductListProps) {
    return (
        <section>
            {initialProducts.map((product) => (
                <article key={product.id}>
                    <h2>{product.title}</h2>
                    <p>Category: {product.category}</p>
                    <p>Precio: {product.price} $</p>
                    <p>Valoracion: {product.rating}</p>
                    <p>Stock: {product.stock}</p>
                </article>
            ))}
        </section>
    );
}