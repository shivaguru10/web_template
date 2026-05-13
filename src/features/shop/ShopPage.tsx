import Link from "next/link";
import { BackButton } from "@/components/common/BackButton";
import { ProductGrid } from "@/components/product/ProductGrid";
import { categories, filterProducts } from "@/lib/catalog";

export function ShopPage({
  category,
  search,
}: {
  category?: string;
  search?: string;
}) {
  const products = filterProducts({ category, search });

  return (
    <div className="container-page py-10">
      <BackButton />
      <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4">
              <h2 className="text-sm font-black uppercase tracking-[0.12em]">
                Filters
              </h2>
              <Link
                href="/shop"
                className="text-xs font-bold uppercase text-neutral-500"
              >
                Clear
              </Link>
            </div>
            <div>
              <h3 className="mb-4 text-xs font-black uppercase tracking-[0.12em]">
                Categories
              </h3>
              <div className="grid gap-3 text-sm text-neutral-500">
                <Link
                  href="/shop"
                  className={!category ? "font-black text-neutral-950" : ""}
                >
                  All
                </Link>
                {categories.map((item) => (
                  <Link
                    key={item.name}
                    href={`/shop?category=${encodeURIComponent(item.name)}`}
                    className={
                      category === item.name ? "font-black text-neutral-950" : ""
                    }
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
        <section>
          <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-black">
                {category || (search ? `Search: ${search}` : "Shop Furniture")}
              </h1>
              <p className="mt-1 text-sm font-semibold text-neutral-500">
                Showing {products.length} products
              </p>
            </div>
            <select className="h-11 border border-neutral-200 bg-white px-4 text-sm font-semibold outline-none">
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
          <ProductGrid products={products} />
        </section>
      </div>
    </div>
  );
}
