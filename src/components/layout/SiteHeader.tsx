"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { categories, getDiscountedPrice, products } from "@/lib/catalog";
import { useCart } from "@/features/cart/CartProvider";
import { useWishlist } from "@/features/wishlist/WishlistProvider";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const { items } = useCart();
  const { ids } = useWishlist();

  const cartCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white">
      <div className="container-page flex min-h-[85px] items-center justify-between gap-8">
        <div className="flex items-center gap-7">
          <button
            type="button"
            className={`relative grid h-[42px] w-[42px] flex-none place-items-center rounded-xl border border-neutral-200 bg-white shadow-sm md:hidden ${
              open ? "before:top-5 before:rotate-45 before:shadow-none after:top-5 after:-rotate-45" : ""
            } before:absolute before:left-3 before:top-3.5 before:h-0.5 before:w-[18px] before:rounded-full before:bg-neutral-950 before:shadow-[0_6px_0_#171717] before:transition-all after:absolute after:left-3 after:top-[26px] after:h-0.5 after:w-[18px] after:rounded-full after:bg-neutral-950 after:transition-all`}
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
          <Link
            href="/"
            className="min-w-0 flex-1 text-xl font-black tracking-[0.18em] md:flex-none"
            onClick={() => setOpen(false)}
          >
            BLITZ
          </Link>
        </div>

        <nav className="hidden flex-1 justify-center gap-7 text-xs font-bold uppercase tracking-[0.14em] text-neutral-500 md:flex">
          <Link href="/shop" className="hover:text-neutral-950">
            Shop
          </Link>
          {categories.slice(0, 5).map((category) => (
            <Link
              key={category.name}
              href={`/shop?category=${encodeURIComponent(category.name)}`}
              className="hover:text-neutral-950"
            >
              {category.name}
            </Link>
          ))}
        </nav>

        <HeaderSearch limit={6} variant="desktop" />

        <div className="flex items-center gap-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-neutral-500 max-md:gap-3 max-md:text-neutral-950">
          <button
            type="button"
            className="flex flex-col items-center gap-1 hover:text-neutral-950 lg:hidden"
            onClick={() => {
              setOpen(false);
              setMobileSearchOpen((value) => !value);
            }}
            aria-label={mobileSearchOpen ? "Close search" : "Open search"}
            aria-expanded={mobileSearchOpen}
          >
            <span className="grid h-6 w-6 place-items-center">
              <SearchIcon />
            </span>
            <span className="text-[0.58rem] normal-case tracking-normal">
              Search
            </span>
          </button>
          <Link
            href="/wishlist"
            className="flex flex-col items-center gap-1 hover:text-neutral-950"
          >
            <span className="grid h-6 w-6 place-items-center md:hidden">
              <HeartIcon />
            </span>
            <span className="max-md:text-[0.58rem] max-md:normal-case max-md:tracking-normal">
              Wishlist {ids.length ? `(${ids.length})` : ""}
            </span>
          </Link>
          <Link
            href="/login"
            className="flex flex-col items-center gap-1 hover:text-neutral-950"
          >
            <span className="grid h-6 w-6 place-items-center md:hidden">
              <ProfileIcon />
            </span>
            <span className="max-md:text-[0.58rem] max-md:normal-case max-md:tracking-normal">
              Profile
            </span>
          </Link>
          <Link
            href="/cart"
            className="flex flex-col items-center gap-1 hover:text-neutral-950"
          >
            <span className="grid h-6 w-6 place-items-center md:hidden">
              <CartIcon />
            </span>
            <span className="max-md:text-[0.58rem] max-md:normal-case max-md:tracking-normal">
              Cart {cartCount ? `(${cartCount})` : ""}
            </span>
          </Link>
        </div>
      </div>

      {mobileSearchOpen ? (
        <div className="border-t border-neutral-100 bg-white px-4 pb-4 pt-3 shadow-[0_18px_30px_rgba(0,0,0,0.08)] lg:hidden">
          <HeaderSearch
            limit={3}
            variant="mobile"
            onNavigate={() => setMobileSearchOpen(false)}
          />
        </div>
      ) : null}

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="fixed left-0 top-0 z-50 flex h-screen w-[min(78vw,320px)] flex-col gap-5 bg-white px-6 pb-7 pt-20 shadow-[20px_0_50px_rgba(0,0,0,0.1)] md:hidden">
            <div className="flex flex-wrap gap-4 text-xs font-black uppercase tracking-[0.08em]">
              <Link href="/cart" onClick={() => setOpen(false)}>
                My Cart
              </Link>
              <Link href="/login" onClick={() => setOpen(false)}>
                Login / Signup
              </Link>
            </div>
            <nav className="grid gap-1 text-base font-black uppercase tracking-[0.08em] text-neutral-950">
              <Link href="/" onClick={() => setOpen(false)}>
                Home
              </Link>
              <Link href="/shop" onClick={() => setOpen(false)}>
                Shop All
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/shop?category=${encodeURIComponent(category.name)}`}
                  onClick={() => setOpen(false)}
                  className="py-2"
                >
                  {category.name.toUpperCase()}
                </Link>
              ))}
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}

type HeaderSearchProps = {
  limit: number;
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
};

type SearchSuggestion = {
  href: string;
  label: string;
  meta: string;
  value: string;
  price: string;
  score: number;
  type: "Product" | "Category";
};

function HeaderSearch({ limit, variant, onNavigate }: HeaderSearchProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [focused, setFocused] = useState(false);
  const blurTimer = useRef<number | null>(null);
  const normalized = search.trim().toLowerCase();

  const suggestions = useMemo(() => {
    if (!normalized) return [];

    const productMatches = products
      .map((product) => {
        const haystack = [
          product.name,
          product.brand,
          product.category,
          product.material,
          ...product.options,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalized)) return null;

        const name = product.name.toLowerCase();
        const score = name.startsWith(normalized)
          ? 0
          : product.brand.toLowerCase().startsWith(normalized)
            ? 1
            : haystack.includes(` ${normalized}`)
              ? 2
              : 3;

        return {
          href: `/product/${product.id}`,
          label: product.name,
          meta: `${product.brand} · ${product.category}`,
          value: product.name,
          price: `Rs. ${getDiscountedPrice(product).toLocaleString("en-IN")}`,
          score,
          type: "Product",
        };
      })
      .filter((suggestion): suggestion is SearchSuggestion => Boolean(suggestion))
      .sort((a, b) => {
        if (!a || !b) return 0;
        return a.score - b.score || a.label.localeCompare(b.label);
      });

    const categoryMatches = categories
      .filter((category) => category.name.toLowerCase().includes(normalized))
      .map((category) => ({
        href: `/shop?category=${encodeURIComponent(category.name)}`,
        label: category.name,
        meta: "Shop category",
        value: category.name,
        price: "",
        score: category.name.toLowerCase().startsWith(normalized) ? 0 : 2,
        type: "Category",
      }));

    return [...categoryMatches, ...productMatches].slice(0, limit);
  }, [limit, normalized]);

  const showSuggestions = focused && normalized.length > 0;

  const submitSearch = (value = search) => {
    const term = value.trim();
    if (!term) return;
    setFocused(false);
    onNavigate?.();
    router.push(`/shop?search=${encodeURIComponent(term)}`);
  };

  const clearBlurTimer = () => {
    if (blurTimer.current) window.clearTimeout(blurTimer.current);
  };

  return (
    <div
      className={
        variant === "desktop"
          ? "relative hidden w-[290px] lg:block"
          : "relative block"
      }
    >
      <div
        className={
          variant === "desktop"
            ? "flex h-11 items-center rounded-full border border-neutral-200 bg-neutral-50 px-4 transition focus-within:border-neutral-950 focus-within:bg-white"
            : "flex h-12 items-center rounded-full border border-neutral-200 bg-neutral-50 px-4"
        }
      >
        <SearchIcon className="h-[18px] w-[18px] text-neutral-500" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onFocus={() => {
            clearBlurTimer();
            setFocused(true);
          }}
          onBlur={() => {
            blurTimer.current = window.setTimeout(() => setFocused(false), 140);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") submitSearch();
            if (event.key === "Escape") setFocused(false);
          }}
          className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-neutral-950 outline-none placeholder:text-neutral-400"
          placeholder="Search furniture"
          aria-label={
            variant === "desktop"
              ? "Search products desktop"
              : "Search products mobile"
          }
        />
        <button
          type="button"
          className="text-[0.62rem] font-black uppercase tracking-[0.12em] text-pink-600"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => submitSearch()}
        >
          Go
        </button>
      </div>

      {showSuggestions ? (
        <div
          className={
            variant === "desktop"
              ? "absolute right-0 top-[calc(100%+10px)] z-50 w-[420px] overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.16)]"
              : "absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-[0_20px_45px_rgba(0,0,0,0.16)]"
          }
        >
          {suggestions.length ? (
            <>
              <div className="border-b border-neutral-100 px-4 py-3 text-[0.65rem] font-black uppercase tracking-[0.16em] text-neutral-400">
                Suggestions
              </div>
              <div className="grid">
                {suggestions.map((suggestion) => (
                  <Link
                    key={`${suggestion.type}-${suggestion.href}`}
                    href={suggestion.href}
                    className="flex items-center gap-3 px-4 py-3 transition hover:bg-neutral-50"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      setSearch(suggestion.value);
                      setFocused(false);
                      onNavigate?.();
                    }}
                  >
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-neutral-100 text-neutral-700">
                      <SearchIcon className="h-[16px] w-[16px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-black text-neutral-950">
                        {suggestion.label}
                      </span>
                      <span className="block truncate text-xs font-semibold text-neutral-500">
                        {suggestion.meta}
                      </span>
                    </span>
                    {suggestion.price ? (
                      <span className="hidden text-xs font-black text-neutral-500 sm:block">
                        {suggestion.price}
                      </span>
                    ) : null}
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <button
              type="button"
              className="flex w-full items-center gap-3 px-4 py-4 text-left transition hover:bg-neutral-50"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => submitSearch()}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-neutral-100">
                <SearchIcon className="h-[16px] w-[16px]" />
              </span>
              <span>
                <span className="block text-sm font-black">
                  Search for "{search.trim()}"
                </span>
                <span className="block text-xs font-semibold text-neutral-500">
                  View all matching furniture
                </span>
              </span>
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
}

function SearchIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M10.75 4a6.75 6.75 0 0 1 5.36 10.85l3.52 3.52a.89.89 0 0 1-1.26 1.26l-3.52-3.52A6.75 6.75 0 1 1 10.75 4Zm0 1.8a4.95 4.95 0 1 0 0 9.9 4.95 4.95 0 0 0 0-9.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true">
      <path
        d="M12 21.35 10.55 20C5.4 15.24 2 12.09 2 8.25A5.25 5.25 0 0 1 7.25 3C9 3 10.68 3.81 11.75 5.09 12.82 3.81 14.5 3 16.25 3A5.25 5.25 0 0 1 21.5 8.25c0 3.84-3.4 6.99-8.55 11.76L12 21.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true">
      <path
        d="M12 12a4.25 4.25 0 1 0 0-8.5 4.25 4.25 0 0 0 0 8.5Zm0 2.25c-4.2 0-7.5 2.87-7.5 6.25 0 .41.34.75.75.75h13.5a.75.75 0 0 0 .75-.75c0-3.38-3.3-6.25-7.5-6.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true">
      <path
        d="M3.75 4.5h1.57c.42 0 .78.29.88.69l.34 1.56h13.71a.75.75 0 0 1 .72.96l-1.63 5.75a1.5 1.5 0 0 1-1.45 1.09H9.17a1.5 1.5 0 0 1-1.46-1.16L6.04 5.99H3.75a.75.75 0 0 1 0-1.5Zm5.8 11.75a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3Zm8.2 0a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3Z"
        fill="currentColor"
      />
    </svg>
  );
}
