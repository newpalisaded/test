import Link from "next/link";
import Image from "next/image";

import type { AccountListing } from "@/lib/types";
import { formatCurrency } from "@/lib/pricing";

type ProductCardProps = {
  listing: AccountListing;
};

export function ProductCard({ listing }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/products/${listing.slug}`} className="block">
        <div className="relative h-44 overflow-hidden bg-slate-100">
          <Image
            src={listing.imageUrl}
            alt={listing.title}
            fill
            unoptimized
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-black text-white">
            -50%
          </span>
          <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-emerald-700">
            Verified seller
          </span>
        </div>
        <div className="space-y-4 p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
              {listing.game}
            </p>
            <h3 className="mt-2 line-clamp-2 text-lg font-black text-slate-950">
              {listing.title}
            </h3>
          </div>
          <p className="line-clamp-2 text-sm text-slate-600">
            {listing.description}
          </p>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-slate-400 line-through">
                {formatCurrency(listing.originalPrice)}
              </p>
              <p className="text-2xl font-black text-slate-950">
                {formatCurrency(listing.discountedPrice)}
              </p>
            </div>
            <span className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-bold text-white">
              View deal
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
