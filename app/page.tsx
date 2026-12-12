import ProductList from "@/components/products/ProductList";
import { getProducts, getCategories } from "@/services/productService";

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <main>
      <h1>MarketLens</h1>
      <p>Catálogo de productos</p>

      <ProductList initialProducts={products} categories={categories} />
    </main>
  );
}