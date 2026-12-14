"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { useAuth } from "@/hooks/useAuth";
import ProductEditForm from "./ProductEditForm";
import styles from "./ProductDetail.module.css";
import { useRouter } from "next/navigation";
import DeleteProductButton from "./DeleteProductButton";
import { useProductContext } from "@/hooks/useProductContext";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({
  product,
}: ProductDetailProps) {
  const { state } = useAuth();
  const router = useRouter();
  const {
  updatedProducts,
  deletedProducts,
  saveProduct,
  removeProduct,
  } = useProductContext();

  const currentProduct = updatedProducts[product.id] ?? product;
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  function handleSave(updatedProduct: Product) {
    saveProduct(updatedProduct);
    setIsEditing(false);
    setMessage("Producto actualizado correctamente.");
  }

  function handleEdit() {
    setMessage("");
    setIsEditing(true);
  }

  function handleDelete(id: number) {
    removeProduct(id);
    router.replace("/");
  }

  if (deletedProducts.includes(product.id)) {
    return (
      <section>
        <Link href="/" className={styles.back}>
          ← Volver al catálogo
        </Link>
        <p>Este producto ha sido eliminado.</p>
      </section>
    );
  }

  return (
    <section>
      <Link href="/" className={styles.back}>
        ← Volver al catálogo
      </Link>

      <article className={styles.container}>
        <div className={styles.imageContainer}>
          <Image
            src={currentProduct.thumbnail}
            alt={currentProduct.title}
            width={450}
            height={450}
            className={styles.image}
          />
        </div>

        <div className={styles.info}>
          {state.isAuthenticated && isEditing ? (
            <ProductEditForm
              product={currentProduct}
              onSave={handleSave}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <>
              <span className={styles.category}>
                {currentProduct.category}
              </span>

              <h1>{currentProduct.title}</h1>

              <p className={styles.rating}>
                ★ {currentProduct.rating} / 5
              </p>

              <p className={styles.price}>
                {currentProduct.price.toFixed(2)} $
              </p>

              <p className={styles.description}>
                {currentProduct.description}
              </p>

              <p className={styles.stock}>
                Unidades disponibles: {currentProduct.stock}
              </p>

              {message && (
                <p className={styles.success} role="status">
                  {message}
                </p>
              )}

              {state.isAuthenticated && (
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.editButton}
                    onClick={handleEdit}
                  >
                    Editar producto
                  </button>

                  <DeleteProductButton
                    productId={currentProduct.id}
                    productTitle={currentProduct.title}
                    onDelete={handleDelete}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </article>
    </section>
  );
}