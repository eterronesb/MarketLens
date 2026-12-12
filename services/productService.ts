import type { Product, ProductsResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products?limit=30`, {
    next: { revalidate: 60 },
  });
  if (!response.ok) {
    throw new Error('Error al obtener los productos');
  }
    const data: ProductsResponse = await response.json();
    return data.products;
}