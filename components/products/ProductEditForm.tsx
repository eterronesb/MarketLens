"use client";

import { useState, type FormEvent } from "react";
import type { Product, ProductUpdate } from "@/types/product";
import { updateProduct } from "@/services/productService";
import { useAuth } from "@/hooks/useAuth";
import styles from "./ProductEditForm.module.css";

interface ProductEditFormProps {
  product: Product;
  onSave: (product: Product) => void;
  onCancel: () => void;
}

export default function ProductEditForm({
  product,
  onSave,
  onCancel,
}: ProductEditFormProps) {
  const { state } = useAuth();

  const [title, setTitle] = useState(product.title);
  const [description, setDescription] = useState(product.description);
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!state.isAuthenticated || !state.token) return;

    if (!title.trim() || !description.trim()) {
      setError("El nombre y la descripción son obligatorios.");
      return;
    }

    const changes: ProductUpdate = {
      title: title.trim(),
      description: description.trim(),
      price: Number(price),
      stock: Number(stock),
    };

    setLoading(true);
    setError("");

    try {
      const updatedProduct = await updateProduct(
        product.id,
        changes,
        state.token
      );

      onSave({ ...product, ...updatedProduct });
    } catch {
      setError("No se pudo actualizar el producto.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Editar producto</h2>

      <div className={styles.field}>
        <label htmlFor="title">Nombre del producto</label>

        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="description">Descripción</label>

        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          required
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="price">Precio ($)</label>

          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="stock">Stock</label>

          <input
            id="stock"
            type="number"
            min="0"
            step="1"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </div>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <button
          type="submit"
          className={styles.save}
          disabled={loading}
        >
          {loading ? "Guardando..." : "Guardar cambios"}
        </button>

        <button
          type="button"
          className={styles.cancel}
          onClick={onCancel}
          disabled={loading}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}