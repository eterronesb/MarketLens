import type {
  Product,
  ProductsResponse,
  ProductUpdate,
  DeletedProduct,
} from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products?limit=30`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Error al obtener los productos");
  }

  const data: ProductsResponse = await response.json();

  return data.products;
}

export async function searchProducts(
  search: string,
  signal: AbortSignal
): Promise<Product[]> {
  const url = search.trim()
    ? `${API_URL}/products/search?q=${encodeURIComponent(search.trim())}&limit=0`
    : `${API_URL}/products?limit=0`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Error al buscar los productos");
  }

  const data: ProductsResponse = await response.json();

  return data.products;
}
export async function getCategories(): Promise<string[]> {
  const response = await fetch(
    `${API_URL}/products/category-list`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error("Error al obtener las categorías");
  }

  return response.json();
}
export async function getProductById(
  id: string
): Promise<Product | null> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    next: { revalidate: 60 },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Error al obtener el producto");
  }

  return response.json();
}

export async function updateProduct(
  id: number,
  changes: ProductUpdate,
  token: string
): Promise<Product> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(changes),
  });

  if (!response.ok) {
    throw new Error("Error al actualizar el producto");
  }

  return response.json();
}

export async function deleteProduct(
  id: number,
  token: string
): Promise<DeletedProduct> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Error al eliminar el producto");
  }

  return response.json();
}