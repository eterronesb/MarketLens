"use client";

import {
  createContext,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/types/product";

interface ProductContextType {
  updatedProducts: Record<number, Product>;
  deletedProducts: number[];
  saveProduct: (product: Product) => void;
  removeProduct: (id: number) => void;
}

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductContext =
  createContext<ProductContextType | null>(null);

export function ProductProvider({
  children,
}: ProductProviderProps) {
  const [updatedProducts, setUpdatedProducts] = useState<
    Record<number, Product>
  >({});

  const [deletedProducts, setDeletedProducts] = useState<number[]>([]);

  function saveProduct(product: Product) {
    setUpdatedProducts((previous) => ({
      ...previous,
      [product.id]: product,
    }));
  }

  function removeProduct(id: number) {
    setDeletedProducts((previous) => [...previous, id]);
  }

  return (
    <ProductContext.Provider
      value={{
        updatedProducts,
        deletedProducts,
        saveProduct,
        removeProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}