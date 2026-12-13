import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductDetail.module.css";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({
  product,
}: ProductDetailProps) {
  return (
    <section>
      <Link href="/" className={styles.back}>
        ← Volver al catálogo
      </Link>

      <article className={styles.container}>
        <div className={styles.imageContainer}>
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={450}
            height={450}
            className={styles.image}
          />
        </div>

        <div className={styles.info}>
          <span className={styles.category}>
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <p className={styles.rating}>
            ★ {product.rating} / 5
          </p>

          <p className={styles.price}>
            {product.price.toFixed(2)} $
          </p>

          <p className={styles.description}>
            {product.description}
          </p>

          <p className={styles.stock}>
            Unidades disponibles: {product.stock}
          </p>
        </div>
      </article>
    </section>
  );
}