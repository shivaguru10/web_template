import Image from "next/image";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/common/BackButton";
import { StorefrontShell } from "@/components/layout/StorefrontShell";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getDiscountedPrice, getProductById, products } from "@/lib/catalog";
import { ProductActions } from "./product-actions";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);
  const price = getDiscountedPrice(product);

  return (
    <StorefrontShell>
      <article className="overflow-hidden bg-[#f6f6f4] py-8">
        <div className="container-page">
          <BackButton
            fallback={`/shop?category=${encodeURIComponent(product.category)}`}
          />
        </div>
        <div className="mx-auto grid max-w-[1280px] items-start gap-[34px] px-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)] max-lg:grid-cols-1 max-lg:px-10 max-md:px-5">
          <div>
            <div className="sticky top-[108px] grid min-h-[520px] place-items-center overflow-hidden rounded-lg border border-black/10 bg-[#eee9e2] shadow-[0_22px_70px_rgba(20,20,20,0.08)] max-lg:static max-lg:aspect-[16/10] max-lg:min-h-0 max-md:aspect-[4/3]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-cover transition duration-700 hover:scale-[1.025]"
              />
            </div>
            <div className="mt-4 rounded-lg border border-black/10 bg-white p-4">
              <strong className="text-xs uppercase tracking-[0.12em]">
                Room-ready delivery
              </strong>
              <p className="mt-1 text-sm text-neutral-500">
                Inspected finish, protected transit, and setup support for your
                space.
              </p>
            </div>
          </div>

          <div className="sticky top-[108px] rounded-lg border border-black/10 bg-white p-7 shadow-[0_22px_70px_rgba(20,20,20,0.08)] max-lg:static max-md:p-5">
            <div className="mb-5 border-b border-neutral-100 pb-5">
            <p className="mb-3 w-max text-xs font-black uppercase tracking-[0.16em] text-pink-600">
              {product.category}
            </p>
            <h1 className="text-[clamp(2rem,3.2vw,3.35rem)] font-black leading-none">{product.name}</h1>
            <h2 className="mt-2 text-base font-bold text-neutral-500">by {product.brand}</h2>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <strong className="text-3xl">Rs. {price.toLocaleString("en-IN")}</strong>
              {product.discount ? (
                <>
                  <span className="text-neutral-400 line-through">
                    Rs. {product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="bg-amber-100 px-2 py-1 text-xs font-black text-amber-700">
                    {product.discount}% OFF
                  </span>
                </>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Inclusive of all taxes. Free delivery available.
            </p>
            <ProductActions product={product} />
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                ["Category", product.category],
                ["Material", product.material],
                ["Delivery", "3-7 Days"],
                ["Warranty", "12 Months"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-neutral-100 bg-neutral-50 p-4">
                  <span className="text-xs uppercase tracking-[0.12em] text-neutral-400">
                    {label}
                  </span>
                  <strong className="mt-1 block">{value}</strong>
                </div>
              ))}
            </div>
            <div className="mt-7 border-t border-neutral-100 pt-6">
              <h3 className="font-black">Product Description</h3>
              <p className="mt-2 leading-7 text-neutral-500">{product.description}</p>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 max-md:grid-cols-2">
              {[
                ["Free Delivery", "On eligible furniture orders"],
                ["Easy Support", "Help with size and setup"],
                ["Secure Checkout", "Protected payment flow"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-neutral-100 bg-white p-3">
                  <strong className="block text-xs font-black">{label}</strong>
                  <span className="mt-1 block text-xs leading-5 text-neutral-500">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <section className="mx-auto mt-14 max-w-[1280px] px-9 max-md:px-5">
          <div className="mb-7">
            <p className="section-kicker">Related Products</p>
            <h2 className="mt-2 text-3xl font-black">Complete This Room</h2>
          </div>
          <ProductGrid products={related} variant="related" />
        </section>
      </article>
    </StorefrontShell>
  );
}
