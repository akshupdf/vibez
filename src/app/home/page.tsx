"use client";

import Image from "next/image";
import LayoutWrapper from "@/components/LayoutWrapper";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { useProducts } from "@/lib/hooks/useProducts";
import ProductSlider from "@/components/ProductSlider";
import { CategoryCard } from "@/components/CategoryCard";
import { JournalCard } from "@/components/JournalCard";

export default function HomePage() {
  const { products: newArrivals2, loading } = useProducts();

  const newArrivals = [
    {
      id: 1,
      title: "Sawyer Bowling Shirt",
      subtitle: "Vintage Blue",
      price: 95,
      category: "shirts",
      image: "/images/product-1.png",
      badges: ["Trending"],
      colors: ["#C7D7DB", "#F1E9DD"],
      rating: 4.8,
    },
    {
      id: 2,
      title: "Eddie Bowling Shirt",
      subtitle: "Ecru & Black",
      price: 95,
      category: "shirts",
      image: "/images/product-2.png",
      badges: ["New", "Trending"],
      colors: ["#F2EEE7", "#1A1A1A"],
      rating: 4.9,
    },
    {
      id: 3,
      title: "Garage Canvas Jacket",
      subtitle: "Vintage Red",
      price: 145,
      category: "jackets",
      image: "/images/product-3.png",
      badges: ["New", "Trending"],
      colors: ["#A84E37"],
      rating: 4.7,
    },
    {
      id: 4,
      title: "Harlan Waxed Canvas Jacket",
      subtitle: "Olive",
      price: 165,
      category: "jackets",
      image: "/images/product-4.png",
      badges: ["New", "Trending"],
      colors: ["#5B5544", "#B2936D"],
      rating: 4.8,
    },
  ];

  const serviceFeatures = [
    {
      title: "15% OFF\nFIRST ORDER",
      description: "Subscribe to our mailing list for 15% off your first order",
    },
    {
      title: "EASY RETURNS\n& INSTANT EXCHANGES",
      description:
        "Get your new items sent out straight away on UK & EU orders",
    },
    {
      title: "FREE WORLDWIDE\nDELIVERY",
      description: "Free worldwide delivery on all orders over £70",
    },
    {
      title: "30 DAY\nRETURNS",
      description: "Orders are eligible for returns within 30 days of dispatch",
    },
  ];

  const categories = [
    {
      id: 1,
      title: "Men's",
      image: "/images/cat1.png",
      href: "/mens",
    },
    {
      id: 2,
      title: "Women's",
      image: "/images/cat2.png",
      href: "/womens",
    },
    {
      id: 3,
      title: "Goods",
      image: "/images/cat3.png",
      href: "/goods",
    },
  ];

  const trendingProducts = [
    {
      id: 1,
      title: "Joshua Denim Jeans",
      subtitle: "Archive Wash",
      price: 90,
      category: "denim",
      image: "/images/trend1.png",
      badges: ["Trending"],
      colors: ["#D6D3CC", "#56729B"],
    },
    {
      id: 2,
      title: "Essential Boxy T-Shirt",
      subtitle: "Black",
      price: 35,
      category: "t-shirts",
      image: "/images/trend2.png",
      badges: ["Trending"],
      colors: ["#2A2A26", "#8F8F84", "#DDA89C"],
    },
    {
      id: 3,
      title: "Essential Boxy T-Shirt",
      subtitle: "White",
      price: 35,
      category: "t-shirts",
      image: "/images/trend3.png",
      badges: ["Trending"],
      colors: ["#2A2A26", "#8F8F84", "#DDA89C"],
    },
    {
      id: 4,
      title: "Eddie Bowling Shirt",
      subtitle: "Ecru & Black",
      price: 95,
      category: "shirts",
      image: "/images/trend4.png",
      badges: ["New", "Trending"],
      colors: ["#F1EEE5", "#1D1D1D"],
    },
  ];

  const journalPosts = [
    {
      id: 1,
      title: "On Set: Lane Splitters",
      date: "24.04.26",
      image: "/images/lb1.png",
      excerpt:
        "Join us on set as we shoot our first instalment of summer—a meeting of studio and the open road, inspired by the golden era of film.",
      href: "/journal/lane-splitters",
    },
    {
      id: 2,
      title: "Archives From Brooklyn",
      date: "27.03.26",
      image: "/images/lb2.png",
      excerpt:
        "The final instalment of spring, this collection celebrates the versatility of heritage workwear fabrics and classic denim.",
      href: "/journal/archives-from-brooklyn",
    },
    {
      id: 3,
      title: "Spring Styling",
      date: "15.03.26",
      image: "/images/lb3.png",
      excerpt:
        "The Spring Styling Edit brings together our most versatile transitional pieces, designed for layering and everyday wear.",
      href: "/journal/spring-styling",
    },
  ];

  return (
    <LayoutWrapper>
      <section className="relative min-h-[88svh] overflow-hidden bg-neutral-950 text-white">
        <Image
          src="/images/Background.png"
          alt="Fashion model showcasing summer collection"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/20" />
        <div className="relative flex min-h-[88svh] flex-col justify-end px-5 pb-14 md:px-10">
          <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-white/80">
            Summer collection
          </p>
          <h1 className="max-w-4xl text-5xl font-black uppercase leading-none tracking-normal md:text-8xl">
            Summer 2026
          </h1>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href="/male"
              className="border border-white bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-950 transition hover:bg-transparent hover:text-white"
            >
              Shop Men
            </a>
            <a
              href="/female"
              className="border border-white bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-950 transition hover:bg-transparent hover:text-white"
            >
              Shop Women
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-300">
        <div className="flex items-center justify-between px-4 py-4 text-[11px] uppercase tracking-[0.16em] md:px-7">
          <h2 className="font-semibold">New Arrivals</h2>
          <div className="flex gap-1">
            <button className="border border-neutral-900 px-3 py-1">All</button>
            <button className="border border-neutral-400 px-3 py-1 text-neutral-500">
              Men
            </button>
            <button className="border border-neutral-400 px-3 py-1 text-neutral-500">
              Women
            </button>
          </div>
        </div>
        {loading ? (
          <div className="flex overflow-x-auto border-t border-neutral-300 md:grid md:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="aspect-[4/5] bg-[#f3f0ea] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className=" ">
            <ProductSlider products={newArrivals} />
          </div>
        )}
      </section>

      <section className="grid border-b border-neutral-300 bg-[#f3f0ea] lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[700px] border-b border-neutral-300 lg:border-b-0 lg:border-r">
          <Image
            src="/images/lookbook.png"
            alt="A screenplay by P&CO"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex min-h-[500px] lg:min-h-[700px] items-center justify-center px-8 py-20 text-center">
          <div className="max-w-md">
            <h2 className="text-[28px] font-semibold uppercase tracking-tight text-neutral-900">
              A SCREENPLAY BY P&amp;CO
            </h2>

            <p className="mt-8 text-[15px] leading-7 text-neutral-600">
              Join us on set as we shoot our first instalment of summer - a
              meeting of studio and the open road, inspired by the golden era of
              film. Mid-century silhouettes, elevated bowling shirts and
              nostalgic detailing come together in motion, capturing the spirit
              of the season as it unfolds.
            </p>

            <a
              href="#"
              className="mt-8 inline-flex items-center gap-2 border-b border-[#c8b28a] pb-1 text-xs uppercase tracking-[0.12em] text-[#c8b28a] transition hover:opacity-70"
            >
              View The Lookbook
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
      <section className="grid border-b border-neutral-300 md:grid-cols-4">
        {serviceFeatures.map((item) => (
          <div
            key={item.title}
            className="flex min-h-[260px] flex-col items-center justify-center border-b border-neutral-300 px-8 text-center md:border-b-0 md:border-r last:border-r-0"
          >
            <h3 className="whitespace-pre-line text-[22px] font-semibold uppercase tracking-[0.08em]">
              {item.title}
            </h3>

            <p className="mt-6 max-w-[280px] text-sm leading-6 text-neutral-600">
              {item.description}
            </p>

            <div className="mt-8 flex h-6 w-6 items-center justify-center rounded-full border border-neutral-500 text-xs">
              i
            </div>
          </div>
        ))}
      </section>

      <section className="border-b border-neutral-300 bg-[#f3f0ea] py-20">
        <div className="mx-auto max-w-[1400px] px-5">
          <h2 className="mb-12 text-center text-[40px] font-semibold uppercase tracking-tight">
            Explore By Category
          </h2>

          <div className="grid gap-8 md:grid-cols-3 px-[8rem] py-10">
            {categories.map((category) => (
              <CategoryCard key={category.id} {...category} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-300">
        <div className="flex items-center justify-between border-b border-neutral-300 px-6 py-5">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em]">
            Trending
          </h2>

          <div className="flex gap-1">
            {["All", "Men's", "Women's"].map((filter) => (
              <button
                key={filter}
                className="border border-neutral-300 px-3 py-1 text-[10px] uppercase tracking-[0.12em]"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <ProductSlider products={trendingProducts} />
      </section>

      <section className="border-y border-neutral-300 bg-[#f3f0ea]">
        <div className="flex items-center justify-between border-b border-neutral-300 px-6 py-5">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em]">
            View lookbooks
          </h2>

          <div className="flex gap-1 underline">View Lookbook</div>
        </div>
        <div className="grid lg:grid-cols-3">
          {journalPosts.map((post) => (
            <JournalCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <footer>
        <Footer />
      </footer>
    </LayoutWrapper>
  );
}
