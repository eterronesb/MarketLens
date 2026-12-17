import ProductList from "@/components/products/ProductList";
import { getProducts, getCategories } from "@/services/productService";

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <main>
      <h1>Catálogo de productos</h1>

      <ProductList 
        initialProducts={products}
        categories={categories} />
    </main>
  );
}