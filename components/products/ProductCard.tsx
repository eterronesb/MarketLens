import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article>
        <h2>{product.title}</h2>
        <p>Categoria: {product.category}</p>
        <p>Precio: {product.price} $</p>
        <p>Valoracion: {product.rating}</p>
        <p>Stock: {product.stock}</p>
    </article>
    );
}