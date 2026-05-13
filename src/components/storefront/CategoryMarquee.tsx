"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/catalog";

export function CategoryMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const currentScroll = useRef(0);
  const start = useRef({ x: 0, scrollLeft: 0 });
  const moved = useRef(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const firstSet = firstSetRef.current;
    if (!container || !firstSet) return;

    const normalize = () => {
      const loopWidth = firstSet.scrollWidth;
      if (!loopWidth) return;
      if (container.scrollLeft >= loopWidth) container.scrollLeft -= loopWidth;
      if (container.scrollLeft < 0) container.scrollLeft += loopWidth;
      currentScroll.current = container.scrollLeft;
    };

    const step = () => {
      if (!dragging) {
        currentScroll.current += 0.55;
        container.scrollLeft = currentScroll.current;
        normalize();
      }
      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
    window.addEventListener("resize", normalize);
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", normalize);
    };
  }, [dragging]);

  const renderSet = (hidden = false) => (
    <div
      ref={hidden ? undefined : firstSetRef}
      aria-hidden={hidden}
      className="flex w-max shrink-0 gap-[30px] px-[30px] max-md:gap-3 max-md:px-5"
    >
      {categories.map((category) => (
        <Link
          key={`${category.name}-${hidden ? "copy" : "main"}`}
          href={`/shop?category=${encodeURIComponent(category.name)}`}
          onClick={(event) => {
            if (moved.current) event.preventDefault();
          }}
          className="group flex min-w-[150px] touch-manipulation flex-col items-center gap-5 text-center max-md:min-w-[92px] max-md:max-w-[92px] max-md:gap-2.5"
        >
          <div className="relative h-[150px] w-[150px] overflow-hidden rounded-[22px] transition group-hover:scale-105 max-md:h-[78px] max-md:w-[78px] max-md:rounded-2xl">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="150px"
              className="object-cover"
            />
          </div>
          <span className="text-sm font-black uppercase tracking-[0.1em] text-neutral-950 max-md:w-full max-md:truncate max-md:text-[0.66rem] max-md:tracking-[0.02em]">
            {category.name}
          </span>
        </Link>
      ))}
    </div>
  );

  return (
    <section className="py-6 text-center max-md:py-3">
      <div className="container-page mb-2 flex items-end justify-between gap-4 text-left">
        <Link
          href="/shop"
          className="max-w-[72%] text-[2.8rem] font-semibold leading-tight transition hover:text-pink-600 max-md:text-2xl max-md:font-black"
          aria-label="Open Blitz Furniture Collection"
        >
          Blitz Furniture Collection
        </Link>
        <Link href="/shop" className="text-sm font-black text-pink-600">
          View All
        </Link>
      </div>
      <div
        ref={containerRef}
        className={`cursor-grab overflow-x-auto pt-2 [-ms-overflow-style:none] [mask-image:linear-gradient(to_right,transparent_0,rgba(0,0,0,.95)_8%,rgba(0,0,0,.95)_92%,transparent_100%)] [scrollbar-width:none] max-md:[mask-image:none] ${
          dragging ? "cursor-grabbing" : ""
        }`}
        onPointerDown={(event) => {
          const container = containerRef.current;
          if (!container) return;
          setDragging(true);
          moved.current = false;
          start.current = { x: event.clientX, scrollLeft: container.scrollLeft };
          container.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const container = containerRef.current;
          if (!container || !dragging) return;
          const delta = event.clientX - start.current.x;
          if (Math.abs(delta) > 6) moved.current = true;
          container.scrollLeft = start.current.scrollLeft - delta;
          currentScroll.current = container.scrollLeft;
        }}
        onPointerUp={(event) => {
          const container = containerRef.current;
          setDragging(false);
          if (container?.hasPointerCapture(event.pointerId)) {
            container.releasePointerCapture(event.pointerId);
          }
          window.setTimeout(() => {
            moved.current = false;
          }, 0);
        }}
        onPointerCancel={() => setDragging(false)}
      >
        <div className="flex w-max items-center">
          {renderSet()}
          {renderSet(true)}
        </div>
      </div>
    </section>
  );
}
