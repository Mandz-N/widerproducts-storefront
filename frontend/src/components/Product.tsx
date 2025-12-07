import { useEffect, useState } from "react";
import type { Product } from "../types/product";
import { getProducts } from "../api/client";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  if (isLoading) return <p>Loading products…</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}
