import ProductList from "@/components/products/ProductList";
import { getProducts } from "@/services/productService";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <main>
      <h1>MarketLens</h1>
      <p>Catálogo de productos</p>

      <ProductList initialProducts={products} />
    </main>
  );
}