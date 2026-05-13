"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { getDiscountedPrice } from "@/lib/catalog";
import { useCart } from "@/features/cart/CartProvider";
import { useWishlist } from "@/features/wishlist/WishlistProvider";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const wishlist = useWishlist();
  const price = getDiscountedPrice(product);

  return (
    <article className="group overflow-hidden border border-neutral-200 bg-white transition hover:shadow-md">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
          <div className="absolute left-3 top-3 z-10 grid gap-2">
            {product.isBestSeller ? <Badge>Best Seller</Badge> : null}
            {product.isNewArrival ? <Badge>New</Badge> : null}
            {product.isTrending ? <Badge>Trending</Badge> : null}
          </div>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 hidden bg-white/95 py-3 text-center text-xs font-black uppercase tracking-[0.12em] md:block">
            Quick View
          </div>
        </div>
      </Link>

      <div className="grid gap-2 p-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-black uppercase tracking-[0.08em]">
              {product.brand}
            </h3>
            <p className="line-clamp-2 min-h-[2.5rem] text-sm text-neutral-500">
              {product.name}
            </p>
          </div>
          <button
            type="button"
            className="hidden h-8 w-8 shrink-0 place-items-center rounded-full bg-neutral-100 text-lg md:grid"
            onClick={() => wishlist.toggle(product.id)}
            aria-label="Toggle wishlist"
          >
            {wishlist.has(product.id) ? "♥" : "♡"}
          </button>
        </div>
        <div className="flex flex-wrap items-baseline gap-2 text-sm">
          <strong>Rs. {price.toLocaleString("en-IN")}</strong>
          {product.discount ? (
            <span className="text-xs text-neutral-400 line-through">
              Rs. {product.price.toLocaleString("en-IN")}
            </span>
          ) : null}
        </div>
        <div className="mt-1 grid grid-cols-2 gap-2 md:block">
          <button
            type="button"
            className="min-h-9 rounded-full bg-pink-600 px-3 text-[0.68rem] font-black uppercase tracking-[0.08em] text-white transition hover:bg-pink-700 md:w-full md:rounded-none md:border md:border-pink-600 md:bg-white md:py-2 md:text-xs md:tracking-[0.12em] md:text-pink-600 md:hover:bg-pink-600 md:hover:text-white"
            onClick={() => addItem(product)}
          >
            Add
          </button>
          <button
            type="button"
            className="min-h-9 rounded-full border border-neutral-200 px-3 text-[0.68rem] font-black uppercase tracking-[0.08em] md:hidden"
            onClick={() => wishlist.toggle(product.id)}
          >
            {wishlist.has(product.id) ? "Saved" : "Wish"}
          </button>
        </div>
      </div>
    </article>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="w-max bg-white px-2 py-1 text-[0.62rem] font-black uppercase tracking-[0.1em] shadow-sm">
      {children}
    </span>
  );
}
