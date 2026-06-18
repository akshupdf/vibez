import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function CategoryCard({
  title,
  image,
  href,
}: {
  title: string;
  image: string;
  href: string;
}) {
  return (
    <Link href={href} className="group border border-neutral-300 bg-[#f3f0ea]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex items-center justify-between border-t border-neutral-300 px-5 py-4">
        <span className="text-[12px] font-semibold uppercase tracking-[0.12em]">
          {title}
        </span>

        <ChevronRight size={16} />
      </div>
    </Link>
  );
}
