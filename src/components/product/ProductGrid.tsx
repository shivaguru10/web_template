import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

export function ProductGrid({
  products,
  variant = "default",
}: {
  products: Product[];
  variant?: "default" | "related";
}) {
  if (!products.length) {
    return (
      <div className="border border-neutral-200 bg-neutral-50 p-10 text-center">
        <h2 className="text-xl font-black">No products found</h2>
        <p className="mt-2 text-neutral-500">Try another category or search.</p>
      </div>
    );
  }

  return (
    <div
      className={
        variant === "related"
          ? "flex gap-3 overflow-x-auto pb-3 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible xl:grid-cols-4 [&>*]:min-w-[170px] md:[&>*]:min-w-0"
          : "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"
      }
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
