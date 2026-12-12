import type { Product } from '@/types/product';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article>
        <Image
            src={product.thumbnail}
            alt={product.title}
            width={300}
            height={300}
        />

        <h2>{product.title}</h2>
        <p>Categoria: {product.category}</p>
        <p>Precio: {product.price} $</p>
        <p>Valoracion: {product.rating}</p>
        <p>Stock: {product.stock}</p>
    </article>
    );
}