"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { useAuth } from "@/hooks/useAuth";
import { useProductContext } from "@/hooks/useProductContext";
import DeleteProductButton from "./DeleteProductButton";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { state } = useAuth();
  const { removeProduct } = useProductContext();

  return (
    <article className={styles.card}>
      <Link
        href={`/products/${product.id}`}
        className={styles.link}
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={300}
          height={300}
          className={styles.image}
        />

        <p className={styles.category}>{product.category}</p>

        <h2 className={styles.title}>{product.title}</h2>

        <p className={styles.price}>
          {product.price.toFixed(2)} $
        </p>

        <div className={styles.details}>
          <span className={styles.rating}>
            ★ {product.rating}
          </span>

          <span>Stock: {product.stock}</span>
        </div>
      </Link>

      {state.isAuthenticated && (
        <div className={styles.actions}>
          <DeleteProductButton
            productId={product.id}
            productTitle={product.title}
            onDelete={removeProduct}
          />
        </div>
      )}
    </article>
  );
}