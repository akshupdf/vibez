import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: {
    id: number;
    title: string;
    price: number;
    category: string;
    thumbnail?: string;
    images?: string[];
    image?: string;
    rating: number;
    brand?: string;
    discountPercentage?: number;
  };
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return `C${price}`;
  };

  const getCategoryTag = (category: string) => {
    const categoryMap: Record<string, string> = {
      "mens-shirts": "Men",
      "mens-shoes": "Men",
      "mens-watches": "Men",
      "womens-dresses": "Women",
      "womens-shoes": "Women",
      "womens-watches": "Women",
      "womens-bags": "Women",
      "womens-jewellery": "Women",
      tops: "Women",
      sunglasses: "Accessories",
    };
    return (
      categoryMap[category] ||
      category.charAt(0).toUpperCase() + category.slice(1)
    );
  };

  const displayPrice = product.discountPercentage
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

  return (
    <Link href={`/product/${product.id}`}>
      <article
        className={`group min-w-[72vw] border-r border-neutral-300 bg-[#f3f0ea] sm:min-w-0 ${className}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
          <Image
            src={product.image || product.images?.[0] || product.thumbnail || ""}
            alt={product.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 72vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          {product.discountPercentage && (
            <div className="absolute top-3 right-3">
              <span className="bg-red-600 text-white px-2 py-1 text-[10px] font-bold uppercase tracking-[0.16em]">
                -{product.discountPercentage}%
              </span>
            </div>
          )}
          <div className="absolute left-3 top-3 flex gap-1.5">
            <span className="border border-neutral-900 bg-[#f6f1e8]/80 px-2 py-1 text-[10px] uppercase tracking-[0.16em]">
              {getCategoryTag(product.category)}
            </span>
          </div>
          <button
            className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full border border-neutral-900/40 bg-[#f6f1e8]/70 text-sm transition hover:bg-neutral-950 hover:text-white"
            aria-label={`Save ${product.title}`}
          >
            +
          </button>
        </div>
        <div className="grid grid-cols-[1fr_auto] gap-4 border-t border-neutral-300 p-3 text-[11px] uppercase tracking-[0.08em]">
          <div>
            <h3 className="font-semibold line-clamp-2">{product.title}</h3>
            {product.brand && (
              <p className="mt-1 text-neutral-500 text-[10px]">
                {product.brand}
              </p>
            )}
          </div>
          <div className="text-right">
            {product.discountPercentage ? (
              <>
                <p className="font-black text-neutral-950">
                  {formatPrice(Math.round(displayPrice))}
                </p>
                <p className="text-xs text-neutral-500 line-through">
                  {formatPrice(product.price)}
                </p>
              </>
            ) : (
              <p className="font-black">{formatPrice(product.price)}</p>
            )}
            <p className="text-xs mt-1 text-neutral-500">⭐ {product.rating}</p>
          </div>
        </div>
      </article>
    </Link>
  );
}
