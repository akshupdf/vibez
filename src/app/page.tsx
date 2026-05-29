import Image from "next/image";

const arrivals = [
  {
    name: "Walter Bowling Shirt",
    color: "Vintage Blue",
    price: "C95",
    image: "/images/product-1.jpg",
    tag: "New",
  },
  {
    name: "Rider Bowling Shirt",
    color: "Cream & Black",
    price: "C95",
    image: "/images/product-2.jpg",
    tag: "New",
  },
  {
    name: "Garden Canvas Jacket",
    color: "Vintage Red",
    price: "C145",
    image: "/images/product-3.jpg",
    tag: "Low stock",
  },
  {
    name: "Malibu Ranch Canvas Jacket",
    color: "Olive",
    price: "C140",
    image: "/images/product-4.jpg",
    tag: "New",
  },
];

const trending = [
  {
    name: "Johnson Denim Jeans",
    color: "Vintage Wash",
    price: "C110",
    image: "/images/trend-1.jpg",
  },
  {
    name: "Essential Boxy T-Shirt",
    color: "Black",
    price: "C50",
    image: "/images/trend-2.jpg",
  },
  {
    name: "Essential Boxy T-Shirt",
    color: "White",
    price: "C50",
    image: "/images/trend-3.jpg",
  },
  {
    name: "Rider Bowling Shirt",
    color: "Cream & Black",
    price: "C95",
    image: "/images/trend-4.jpg",
  },
];

const categories = [
  { title: "Men's", image: "/images/category-men.jpg" },
  { title: "Women's", image: "/images/category-women.jpg" },
  { title: "Goods", image: "/images/category-goods.jpg" },
];

const stories = [
  {
    title: "On Set: Lane Splitters",
    image: "/images/lookbook-1.jpg",
    copy:
      "A closer look at the season's sun-baked palette, relaxed western shirting, and easy denim silhouettes.",
  },
  {
    title: "Archives From Brooklyn",
    image: "/images/lookbook-2.jpg",
    copy:
      "River Deli hosts a neighborhood edit of spring layers, caps, camp collars, and lived-in textures.",
  },
  {
    title: "Spring Styling",
    image: "/images/lookbook-3.jpg",
    copy:
      "The styling team pairs tonal basics with utility outerwear for warm days and long evenings.",
  },
];

const services = [
  ["15% Off First Order", "Subscribe to our newsletter to receive 15% off."],
  ["Easy Returns", "14 day exchanges and returns across all orders."],
  ["Free Worldwide Delivery", "Free shipping on orders over C175."],
  ["30 Day Returns", "Orders can be returned within 30 days of dispatch."],
];

function ProductCard({
  product,
}: {
  product: {
    name: string;
    color: string;
    price: string;
    image: string;
    tag?: string;
  };
}) {
  return (
    <article className="group min-w-[72vw] border-r border-neutral-300 bg-[#f3f0ea] sm:min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={`${product.name} in ${product.color}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 72vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="border border-neutral-900 bg-[#f6f1e8]/80 px-2 py-1 text-[10px] uppercase tracking-[0.16em]">
            {product.tag ?? "Trending"}
          </span>
        </div>
        <button
          className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border border-neutral-900/40 bg-[#f6f1e8]/70 text-sm transition hover:bg-neutral-950 hover:text-white"
          aria-label={`Save ${product.name}`}
        >
          +
        </button>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-4 border-t border-neutral-300 p-3 text-[11px] uppercase tracking-[0.08em]">
        <div>
          <h3 className="font-semibold">{product.name}</h3>
          <p className="mt-1 text-neutral-500">{product.color}</p>
        </div>
        <p>{product.price}</p>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#eee9df] text-neutral-950">
      <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-3 items-center px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-white mix-blend-difference md:px-7">
        <nav className="hidden gap-5 md:flex">
          <a href="#shop">Men</a>
          <a href="#shop">Women</a>
          <a href="#stories">Goods</a>
          <a href="#stories">Lookbook</a>
        </nav>
        <a className="md:hidden" href="#shop">
          Menu
        </a>
        <a href="#" className="justify-self-center text-sm font-black tracking-[0.22em]">
          VBYZ
        </a>
        <nav className="flex justify-end gap-4">
          <a className="hidden md:inline" href="#stories">
            About
          </a>
          <a href="#shop">Search</a>
          <a href="#cart">Bag</a>
        </nav>
      </header>

      <section className="relative min-h-[88svh] overflow-hidden bg-neutral-950 text-white">
        <Image
          src="/images/hero.jpg"
          alt="VBYZ summer 2026 campaign shot"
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
              href="#shop"
              className="border border-white bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-950 transition hover:bg-transparent hover:text-white"
            >
              Shop Men
            </a>
            <a
              href="#shop"
              className="border border-white bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-950 transition hover:bg-transparent hover:text-white"
            >
              Shop Women
            </a>
          </div>
        </div>
      </section>

      <section id="shop" className="border-y border-neutral-300">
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
        <div className="flex overflow-x-auto border-t border-neutral-300 md:grid md:grid-cols-4">
          {arrivals.map((product) => (
            <ProductCard key={product.name + product.color} product={product} />
          ))}
        </div>
      </section>

      <section className="grid border-b border-neutral-300 bg-[#f3f0ea] md:grid-cols-2">
        <div className="relative min-h-[360px] border-b border-neutral-300 md:border-b-0 md:border-r">
          <Image
            src="/images/studio.jpg"
            alt="Studio set from the VBYZ campaign"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex min-h-[360px] items-center justify-center px-8 py-16 text-center">
          <div className="max-w-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">
              A screenplay by PSCO
            </p>
            <p className="mt-5 text-sm leading-6 text-neutral-600">
              Join us on set as we shoot our first installment of Summer, a
              season of relaxed tailoring, lived-in color, and desert-worn
              classics made for everyday motion.
            </p>
            <a
              href="#stories"
              className="mt-6 inline-block border-b border-neutral-950 pb-1 text-[11px] uppercase tracking-[0.16em]"
            >
              View the lookbook
            </a>
          </div>
        </div>
      </section>

      <section className="grid border-b border-neutral-300 md:grid-cols-4">
        {services.map(([title, copy]) => (
          <div
            key={title}
            className="border-b border-neutral-300 px-6 py-9 text-center md:border-b-0 md:border-r last:md:border-r-0"
          >
            <h3 className="text-[11px] font-black uppercase tracking-[0.16em]">
              {title}
            </h3>
            <p className="mx-auto mt-3 max-w-44 text-xs leading-5 text-neutral-600">
              {copy}
            </p>
          </div>
        ))}
      </section>

      <section className="px-4 py-14 md:px-7">
        <h2 className="text-center text-sm font-black uppercase tracking-[0.22em]">
          Explore by Category
        </h2>
        <div className="mx-auto mt-9 grid max-w-6xl gap-8 md:grid-cols-3">
          {categories.map((category) => (
            <a
              key={category.title}
              href="#shop"
              className="group border border-neutral-300 bg-[#f7f2e9]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={category.image}
                  alt={`${category.title} category`}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between border-t border-neutral-300 p-4 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <span>{category.title}</span>
                <span aria-hidden="true">-&gt;</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-300">
        <div className="flex items-center justify-between px-4 py-4 text-[11px] uppercase tracking-[0.16em] md:px-7">
          <h2 className="font-semibold">Trending</h2>
          <a href="#shop" className="border border-neutral-900 px-3 py-1">
            Shop all
          </a>
        </div>
        <div className="flex overflow-x-auto border-t border-neutral-300 md:grid md:grid-cols-4">
          {trending.map((product) => (
            <ProductCard key={product.name + product.color} product={product} />
          ))}
        </div>
      </section>

      <section id="stories" className="border-b border-neutral-300">
        <div className="flex items-center justify-between px-4 py-4 text-[11px] uppercase tracking-[0.16em] md:px-7">
          <h2 className="font-semibold">View Lookbooks</h2>
          <a href="#" className="border-b border-neutral-950 pb-1">
            See all journals
          </a>
        </div>
        <div className="grid border-t border-neutral-300 md:grid-cols-3">
          {stories.map((story) => (
            <article
              key={story.title}
              className="border-b border-neutral-300 bg-[#f7f2e9] md:border-b-0 md:border-r last:md:border-r-0"
            >
              <div className="relative aspect-[5/3] overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-[11px] font-black uppercase tracking-[0.16em]">
                  {story.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-neutral-600">
                  {story.copy}
                </p>
                <a
                  href="#"
                  className="mt-5 inline-block border-b border-neutral-950 pb-1 text-[11px] uppercase tracking-[0.16em]"
                >
                  Read more
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="cart" className="relative overflow-hidden bg-neutral-950 text-white">
        <Image
          src="/images/footer-car.jpg"
          alt="Black convertible campaign car"
          fill
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="relative px-4 py-12 md:px-7">
          <p className="text-[clamp(3rem,13vw,12rem)] font-black uppercase leading-none tracking-normal">
            A mindset for purposeful living
          </p>
          <div className="mt-10 grid gap-8 border-t border-white/30 pt-8 text-[11px] uppercase tracking-[0.16em] md:grid-cols-[1fr_2fr_1fr]">
            <a className="text-lg font-black tracking-[0.22em]" href="#">
              VBYZ
            </a>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {["Contact", "Returns", "Delivery", "Privacy"].map((item) => (
                <a key={item} href="#">
                  {item}
                </a>
              ))}
            </div>
            <form className="flex border border-white/50">
              <input
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-white placeholder:text-white/70 focus:outline-none"
                placeholder="Email address"
                aria-label="Email address"
              />
              <button className="border-l border-white/50 px-4" type="submit">
                Join
              </button>
            </form>
          </div>
        </div>
      </footer>
    </main>
  );
}
