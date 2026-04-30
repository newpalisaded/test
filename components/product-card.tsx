import Link from "next/link";
import Image from "next/image";

import type { AccountListing } from "@/lib/types";
import { formatCurrency } from "@/lib/pricing";

type ProductCardProps = {
  listing: AccountListing;
};

export function ProductCard({ listing }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-fp-border bg-white shadow-card transition hover:shadow-card-hover">
      <Link href={`/products/${listing.slug}`} className="block">
        <div className="relative h-36 overflow-hidden bg-fp-light-bg">
          <Image
            src={listing.imageUrl}
            alt={listing.title}
            fill
            unoptimized
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
            -50%
          </span>
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-fp-blue">{listing.game}</p>
              <h3 className="mt-1 truncate text-sm font-semibold text-fp-dark">
                {listing.title}
              </h3>
            </div>
            {listing.sellerVerified && (
              <span className="shrink-0 rounded bg-fp-blue-light px-1.5 py-0.5 text-[10px] font-semibold text-fp-blue">
                Verified
              </span>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {listing.tags.map((tag) => (
              <span key={tag} className="rounded bg-fp-light-bg px-2 py-0.5 text-[11px] font-medium text-fp-gray">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-end justify-between border-t border-fp-border pt-3">
            <div>
              <p className="text-xs text-fp-gray line-through">
                {formatCurrency(listing.originalPrice)}
              </p>
              <p className="text-lg font-bold text-fp-dark">
                {formatCurrency(listing.discountedPrice)}
              </p>
            </div>
            <span className="rounded-md bg-fp-blue px-3 py-1.5 text-xs font-semibold text-white transition group-hover:bg-fp-blue-hover">
              View deal
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
