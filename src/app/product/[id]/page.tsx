"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import LayoutWrapper from "@/components/LayoutWrapper";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { useProduct } from "@/lib/hooks/useProducts";

export default function ProductPage({ params }: { params: { id: string } }) {
  const { product, loading } = useProduct(parseInt(params.id));

  if (loading) {
    return (
      <LayoutWrapper>
        <div className="flex items-center justify-center min-h-[60svh]">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-neutral-950"></div>
        </div>
      </LayoutWrapper>
    );
  }

  if (!product) {
    notFound();
  }

  const relatedProducts = [
    { id: 21, title: "Related Fashion Item 1", price: 89.99, category: "mens-shirts", thumbnail: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80", images: [], rating: 4.5, brand: "Brand X" },
    { id: 22, title: "Related Fashion Item 2", price: 129.99, category: "womens-dresses", thumbnail: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", images: [], rating: 4.8, brand: "Brand Y" },
    { id: 23, title: "Related Fashion Item 3", price: 159.99, category: "mens-watches", thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80", images: [], rating: 4.3, brand: "Brand Z" },
    { id: 24, title: "Related Fashion Item 4", price: 79.99, category: "tops", thumbnail: "https://images.unsplash.com/photo-1525507110294-74a3a2778693?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", images: [], rating: 4.6, brand: "Brand A" },
  ];

  const formatPrice = (price: number) => {
    return `C${price}`;
  };

  const displayPrice = product.discountPercentage
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

  return (
    <div>
      <LayoutWrapper>
        <div className="grid min-h-[60svh] bg-neutral-950 text-white md:grid-cols-2">
          <div className="relative">
            <Image
              src={product.images[0] || product.thumbnail}
              alt={product.title}
              fill
              sizes="50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 flex gap-2">
              {product.images.slice(0, 3).map((image, index) => (
                <div
                  key={index}
                  className="aspect-square w-20 border-2 border-white cursor-pointer hover:border-yellow-400 transition"
                >
                  <Image
                    src={image}
                    alt={`Product thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center px-8 py-16 md:px-16">
            <div className="mb-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </span>
              {product.brand && (
                <p className="text-sm mt-2 text-white/60">{product.brand}</p>
              )}
              <h1 className="mt-4 text-5xl font-black uppercase tracking-normal md:text-7xl line-clamp-2">
                {product.title}
              </h1>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-xl ${
                        i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-400'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-white/80">
                  {product.rating} out of 5
                </span>
              </div>
            </div>

            <div className="mb-8">
              {product.discountPercentage ? (
                <>
                  <p className="text-3xl font-black text-yellow-400">{formatPrice(Math.round(displayPrice))}</p>
                  <p className="text-xl text-neutral-500 line-through">{formatPrice(product.price)}</p>
                  <p className="text-sm mt-1 text-green-400 font-semibold">
                    Save {formatPrice(product.price - displayPrice)} ({product.discountPercentage}% off)
                  </p>
                </>
              ) : (
                <p className="text-3xl font-black">{formatPrice(product.price)}</p>
              )}
              <p className="text-sm mt-2 text-white/80">
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </p>
            </div>

            <div className="mb-8">
              <p className="text-sm leading-6 text-white/80">
                {product.description}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] mb-3">Features</h3>
              <ul className="text-sm space-y-2 text-white/80">
                <li>• Premium quality materials</li>
                <li>• Comfortable fit</li>
                <li>• Durable construction</li>
                <li>• Stylish design</li>
                <li>• Easy care instructions</li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-neutral-950 px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition hover:bg-neutral-950 hover:text-white">
                Add to Cart
              </button>
              <button className="border border-white px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition hover:bg-white hover:text-neutral-950">
                Save
              </button>
            </div>
          </div>
        </div>

        <div className="border-y border-neutral-300">
          <div className="px-4 py-6 md:px-7">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-6">
              Related Products
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </div>
      </LayoutWrapper>
      <Footer />
    </div>
  );
}