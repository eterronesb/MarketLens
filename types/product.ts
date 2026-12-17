export interface Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    thumbnail: string;
    images: string[];
}

export interface ProductsResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

export type ProductUpdate = Pick<
  Product,
  "title" | "description" | "price" | "stock"
>;

export interface DeletedProduct extends Product {
  isDeleted: boolean;
  deletedOn: string;
}