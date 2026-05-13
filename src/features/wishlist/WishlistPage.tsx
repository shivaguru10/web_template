"use client";

import Link from "next/link";
import { BackButton } from "@/components/common/BackButton";
import { ProductGrid } from "@/components/product/ProductGrid";
import { products } from "@/lib/catalog";
import { useWishlist } from "./WishlistProvider";

export function WishlistPage() {
  const { ids } = useWishlist();
  const savedProducts = products.filter((product) => ids.includes(product.id));

  if (!savedProducts.length) {
    return (
      <div className="container-page grid min-h-[60vh] place-items-center py-16 text-center">
        <div>
          <BackButton fallback="/shop" />
          <div className="mx-auto text-6xl">♡</div>
          <h1 className="mt-6 text-3xl font-black">Your Wishlist is Empty</h1>
          <p className="mt-2 text-neutral-500">
            Save items you love to your wishlist.
          </p>
          <Link href="/shop" className="brand-button mt-7 inline-block">
            Explore Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-12">
      <BackButton fallback="/shop" />
      <div className="mb-8 flex items-baseline justify-between border-b border-neutral-100 pb-5">
        <h1 className="text-3xl font-black uppercase tracking-[0.06em]">
          Your Wishlist
        </h1>
        <span className="font-semibold text-neutral-400">
          {savedProducts.length} Items
        </span>
      </div>
      <ProductGrid products={savedProducts} />
    </div>
  );
}
