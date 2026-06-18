"use client";

"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-3 items-center px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-white mix-blend-difference md:px-7">
      <nav className="hidden gap-5 md:flex">
        <Link href="/home" className="hover:text-neutral-300 transition">Home</Link>
        <Link href="/male" className="hover:text-neutral-300 transition">Men</Link>
        <Link href="/female" className="hover:text-neutral-300 transition">Women</Link>
        <Link href="/product/1" className="hover:text-neutral-300 transition">Products</Link>
      </nav>
      <button
        className="md:hidden"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        Menu
      </button>
      <Link href="/home" className="justify-self-center text-sm font-black tracking-[0.22em]">
        VBYZ
      </Link>
      <nav className="flex justify-end gap-4">
        <Link href="/about" className="hidden md:inline hover:text-neutral-300 transition">
          About
        </Link>
        <Link href="/search" className="hover:text-neutral-300 transition">
          Search
        </Link>
        <Link href="/cart" className="hover:text-neutral-300 transition">
          Bag
        </Link>
      </nav>
    </header>
  );
}