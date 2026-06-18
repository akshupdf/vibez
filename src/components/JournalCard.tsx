import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface JournalCardProps {
  post: {
    id: number;
    title: string;
    date: string;
    image: string;
    excerpt: string;
    href: string;
  };
}

export function JournalCard({ post }: JournalCardProps) {
  return (
    <article className="group flex h-full flex-col border-r border-neutral-300 last:border-r-0">
      <Link href={post.href}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col border-t border-neutral-300 bg-[#f3f0ea] p-6">
        <h3 className="text-[18px] font-semibold uppercase tracking-[0.08em]">
          {post.title}
        </h3>

        <p className="mt-5 text-sm leading-6 text-neutral-600">
          {post.date} | {post.excerpt}
        </p>

        <Link
          href={post.href}
          className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em]"
        >
          Read More
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
