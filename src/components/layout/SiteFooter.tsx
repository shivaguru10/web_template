import Link from "next/link";
import { categories } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-[#111115] py-12 text-white">
      <div className="container-page grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <h2 className="text-2xl font-black tracking-[0.18em]">BLITZ</h2>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
            Room-ready furniture, decor, storage, and lighting for polished,
            comfortable homes.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.16em]">
            Online furniture shopping
          </h3>
          <div className="mt-5 grid gap-2 text-sm text-white/60">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.name}
                href={`/shop?category=${encodeURIComponent(category.name)}`}
                className="hover:text-white"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.16em]">
            Useful links
          </h3>
          <div className="mt-5 grid gap-2 text-sm text-white/60">
            <Link href="/wishlist" className="hover:text-white">
              Wishlist
            </Link>
            <Link href="/cart" className="hover:text-white">
              Cart
            </Link>
            <Link href="/login" className="hover:text-white">
              Login
            </Link>
          </div>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.12em] text-white/45">
        Copyright 2026 Blitz Furniture. All rights reserved.
      </div>
    </footer>
  );
}
