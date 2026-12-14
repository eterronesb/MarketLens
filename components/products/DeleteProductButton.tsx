"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { deleteProduct } from "@/services/productService";
import styles from "./DeleteProductButton.module.css";

interface DeleteProductButtonProps {
  productId: number;
  productTitle: string;
  onDelete: (id: number) => void;
}

export default function DeleteProductButton({
  productId,
  productTitle,
  onDelete,
}: DeleteProductButtonProps) {
  const { state } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    if (!state.isAuthenticated || !state.token) return;

    const confirmed = window.confirm(
      `¿Seguro que quieres eliminar "${productTitle}"?`
    );

    if (!confirmed) return;

    setLoading(true);
    setError("");

    try {
      await deleteProduct(productId, state.token);
      onDelete(productId);
    } catch {
      setError("No se pudo eliminar el producto.");
    } finally {
      setLoading(false);
    }
  }

  if (!state.isAuthenticated) return null;

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.deleteButton}
        onClick={handleDelete}
        disabled={loading}
      >
        {loading ? "Eliminando..." : "Eliminar producto"}
      </button>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}