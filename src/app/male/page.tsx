"use client";

import { useState } from "react";
import Image from "next/image";
import LayoutWrapper from "@/components/LayoutWrapper";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { useProducts } from "@/lib/hooks/useProducts";

export default function MalePage() {
  const [filter, setFilter] = useState<"all" | string>("all");
  const { products, loading } = useProducts(filter === "all" ? undefined : filter);

  const displayProducts = filter === "all"
    ? products.filter(p => p.category.includes('mens')).slice(0, 8)
    : products;

  const menCategories = [
    { id: 'mens-shirts', name: 'Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80' },
    { id: 'mens-shoes', name: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80' },
    { id: 'mens-watches', name: 'Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80' },
  ];

  return (
    <div>
      <LayoutWrapper>
        <section className="relative min-h-[60svh] overflow-hidden bg-neutral-950 text-white">
          <Image
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Men's fashion collection"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/20" />
          <div className="relative flex min-h-[60svh] flex-col items-center justify-center px-5 pb-14 md:px-10 text-center">
            <h1 className="max-w-4xl text-5xl font-black uppercase leading-none tracking-normal md:text-8xl">
              Men's Collection
            </h1>
            <p className="mt-4 text-lg text-white/80">
              Explore our curated selection of timeless essentials
            </p>
          </div>
        </section>

        <section className="border-y border-neutral-300 py-12">
          <div className="text-center mb-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em]">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {menCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className="relative aspect-[4/5] overflow-hidden bg-[#f3f0ea] group"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-[11px] font-semibold text-white uppercase tracking-[0.16em]">
                    {category.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <div className="border-y border-neutral-300">
          <div className="flex flex-col md:flex-row md:items-center justify-between px-4 py-4 text-[11px] uppercase tracking-[0.16em] md:px-7">
            <h2 className="font-semibold mb-4 md:mb-0">Men's Products</h2>
            <div className="flex gap-1">
              <button
                onClick={() => setFilter("all")}
                className={`px-3 py-1 ${filter === "all" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("mens-shirts")}
                className={`px-3 py-1 ${filter === "mens-shirts" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                Shirts
              </button>
              <button
                onClick={() => setFilter("mens-shoes")}
                className={`px-3 py-1 ${filter === "mens-shoes" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                Shoes
              </button>
              <button
                onClick={() => setFilter("mens-watches")}
                className={`px-3 py-1 ${filter === "mens-watches" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                Watches
              </button>
            </div>
          </div>
          {loading ? (
            <div className="flex overflow-x-auto border-t border-neutral-300 md:grid md:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-[4/5] bg-[#f3f0ea] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="flex overflow-x-auto border-t border-neutral-300 md:grid md:grid-cols-4">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </LayoutWrapper>
      <Footer />
    </div>
  );
}