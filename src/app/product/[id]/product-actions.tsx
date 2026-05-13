"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import { useCart } from "@/features/cart/CartProvider";
import { useWishlist } from "@/features/wishlist/WishlistProvider";

export function ProductActions({ product }: { product: Product }) {
  const [selected, setSelected] = useState(product.options[0] ?? "Standard");
  const { addItem } = useCart();
  const wishlist = useWishlist();

  return (
    <div className="mt-7">
      <p className="mb-3 text-xs font-black uppercase tracking-[0.12em]">
        Select finish / option
      </p>
      <div className="flex flex-wrap gap-2">
        {product.options.map((option) => (
          <button
            key={option}
            className={`min-h-10 min-w-[60px] rounded-lg border px-3 text-xs font-black transition md:min-h-[46px] md:min-w-[88px] md:px-5 ${
              selected === option
                ? "border-neutral-950 bg-neutral-950 text-white"
                : "border-neutral-200 bg-white"
            }`}
            onClick={() => setSelected(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2 md:gap-3">
        <button
          className="min-h-11 rounded-full bg-pink-600 px-3 text-[0.72rem] font-black uppercase tracking-[0.1em] text-white shadow-[0_10px_24px_rgba(230,0,126,0.2)] transition hover:-translate-y-0.5 hover:bg-pink-700 md:min-h-[58px] md:rounded-lg md:px-5 md:text-sm md:tracking-[0.16em] md:shadow-[0_16px_34px_rgba(230,0,126,0.24)]"
          onClick={() => addItem(product, selected)}
        >
          Add to Cart
        </button>
        <button
          className="min-h-11 rounded-full border border-neutral-200 px-3 text-[0.72rem] font-black uppercase tracking-[0.1em] transition hover:border-neutral-950 md:min-h-[58px] md:rounded-lg md:px-5 md:text-sm md:tracking-[0.14em]"
          onClick={() => wishlist.toggle(product.id)}
        >
          {wishlist.has(product.id) ? "Wishlisted" : "Wishlist"}
        </button>
      </div>
    </div>
  );
}
