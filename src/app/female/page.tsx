"use client";

import { useState } from "react";
import Image from "next/image";
import LayoutWrapper from "@/components/LayoutWrapper";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { useProducts } from "@/lib/hooks/useProducts";

export default function FemalePage() {
  const [filter, setFilter] = useState<"all" | string>("all");
  const { products, loading } = useProducts(filter === "all" ? undefined : filter);

  const displayProducts = filter === "all"
    ? products.filter(p => p.category.includes('womens') || p.category === 'tops').slice(0, 8)
    : products;

  const womenCategories = [
    { id: 'womens-dresses', name: 'Dresses', image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80' },
    { id: 'womens-shoes', name: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80' },
    { id: 'womens-bags', name: 'Bags', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80' },
    { id: 'tops', name: 'Tops', image: 'https://images.unsplash.com/photo-1525507110294-74a3a2778693?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80' },
    { id: 'womens-jewellery', name: 'Jewellery', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80' },
  ];

  return (
    <div>
      <LayoutWrapper>
        <section className="relative min-h-[60svh] overflow-hidden bg-neutral-950 text-white">
          <Image
            src="https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Women's fashion collection"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/20" />
          <div className="relative flex min-h-[60svh] flex-col items-center justify-center px-5 pb-14 md:px-10 text-center">
            <h1 className="max-w-4xl text-5xl font-black uppercase leading-none tracking-normal md:text-8xl">
              Women's Collection
            </h1>
            <p className="mt-4 text-lg text-white/80">
              Discover elegant pieces for every occasion
            </p>
          </div>
        </section>

        <section className="border-y border-neutral-300 py-12">
          <div className="text-center mb-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em]">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {womenCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className="relative aspect-[4/5] overflow-hidden bg-[#f3f0ea] group"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="25vw"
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
            <h2 className="font-semibold mb-4 md:mb-0">Women's Products</h2>
            <div className="flex gap-1">
              <button
                onClick={() => setFilter("all")}
                className={`px-3 py-1 ${filter === "all" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("womens-dresses")}
                className={`px-3 py-1 ${filter === "womens-dresses" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                Dresses
              </button>
              <button
                onClick={() => setFilter("womens-shoes")}
                className={`px-3 py-1 ${filter === "womens-shoes" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                Shoes
              </button>
              <button
                onClick={() => setFilter("tops")}
                className={`px-3 py-1 ${filter === "tops" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                Tops
              </button>
              <button
                onClick={() => setFilter("womens-bags")}
                className={`px-3 py-1 ${filter === "womens-bags" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                Bags
              </button>
              <button
                onClick={() => setFilter("womens-jewellery")}
                className={`px-3 py-1 ${filter === "womens-jewellery" ? "border border-neutral-900" : "border border-neutral-400 text-neutral-500"}`}
              >
                Jewellery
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