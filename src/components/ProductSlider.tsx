// components/ProductSlider.tsx

"use client";

import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ProductCard from "./ProductCard";

import "swiper/css";
import "swiper/css/navigation";

export interface Product {
  id: number;
  title: string;
  subtitle?: string;
  price: number;
  category: string;

  image: string;
  images?: string[];

  badges?: string[];
  colors?: string[];

  rating?: number;
  brand?: string;
  discountPercentage?: number;
}

interface ProductSliderProps {
  products: Product[];
}

export default function ProductSlider({ products }: ProductSliderProps) {
  return (
    <div className="border-t border-neutral-300">
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={0}
        slidesPerView={1.2}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="border-r border-neutral-300">
            <ProductCard product={product} className="min-w-0 border-r-0" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
