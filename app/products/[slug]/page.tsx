import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { ProgressBar } from "@/components/progress-bar";
import { Reviews } from "@/components/reviews";
import { formatCurrency, getListingBySlug, getStoredReferralProgress, listings, reviews } from "@/lib/data";
import { getMarketplaceListings } from "@/lib/lzt";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const liveListings = await getMarketplaceListings();
  const listing = liveListings.find((item) => item.slug === slug) ?? getListingBySlug(slug);

  if (!listing) {
    notFound();
  }

  const referralProgress = getStoredReferralProgress(listing);

  return (
    <main className="min-h-screen bg-fp-light-bg">
      {/* Breadcrumb */}
      <div className="border-b border-fp-border bg-white">
        <div className="container py-3">
          <nav className="flex items-center gap-2 text-sm text-fp-gray">
            <Link href="/marketplace" className="hover:text-fp-blue">Marketplace</Link>
            <span>›</span>
            <Link href={`/marketplace?category=${encodeURIComponent(listing.category)}`} className="hover:text-fp-blue">
              {listing.category}
            </Link>
            <span>›</span>
            <span className="truncate text-fp-dark">{listing.title}</span>
          </nav>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Main Content */}
          <div className="space-y-6">
            {/* Product Card */}
            <div className="overflow-hidden rounded-lg border border-fp-border bg-white shadow-card">
              <div className="relative h-64 overflow-hidden bg-fp-light-bg sm:h-80">
                <Image
                  alt={listing.title}
                  className="object-cover"
                  fill
                  src={listing.imageUrl}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  unoptimized
                />
                <span className="absolute left-4 top-4 rounded bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                  -50%
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-fp-blue">{listing.category}</p>
                    <h1 className="mt-1 text-2xl font-bold text-fp-dark">{listing.title}</h1>
                  </div>
                  {listing.sellerVerified && (
                    <span className="shrink-0 rounded bg-fp-blue-light px-2 py-1 text-xs font-semibold text-fp-blue">
                      Verified seller
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-fp-gray">{listing.description}</p>

                {/* Attributes */}
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    ["Game", listing.game],
                    ["Rank / Level", `${listing.rank} / Lv.${listing.level}`],
                    ["Seller", listing.sellerVerified ? "Verified" : "Marketplace"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-md border border-fp-border bg-fp-light-bg p-3">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-fp-gray">{label}</p>
                      <p className="mt-1 text-sm font-semibold text-fp-dark">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {listing.tags.map((tag) => (
                    <span key={tag} className="rounded bg-fp-light-bg px-2.5 py-1 text-xs font-medium text-fp-gray">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews */}
            <Reviews reviews={reviews} />
          </div>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            {/* Pricing Card */}
            <div className="rounded-lg border border-fp-border bg-white p-5 shadow-card">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-medium text-fp-gray">Discounted price</p>
                  <p className="text-3xl font-bold text-fp-dark">{formatCurrency(listing.discountedPrice)}</p>
                  <p className="mt-1 text-sm text-fp-gray">
                    <span className="line-through">{formatCurrency(listing.originalPrice)}</span>{" "}
                    <span className="font-semibold text-red-500">-50%</span>
                  </p>
                </div>
                <span className="rounded bg-fp-blue-light px-2.5 py-1 text-xs font-semibold text-fp-blue">Crypto only</span>
              </div>

              <div className="mt-5 grid gap-2">
                <Link
                  href={`/checkout/${listing.slug}`}
                  className="rounded-md bg-fp-blue px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-fp-blue-hover"
                >
                  Buy with crypto
                </Link>
                <Link
                  href="/dashboard"
                  className="rounded-md border border-fp-border px-4 py-3 text-center text-sm font-semibold text-fp-dark transition hover:border-fp-blue hover:text-fp-blue"
                >
                  Get this account for FREE
                </Link>
              </div>
            </div>

            {/* Referral Progress */}
            <div className="rounded-lg border border-fp-border bg-white p-5 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-fp-blue">Referral progress</p>
              <h2 className="mt-2 text-sm font-bold text-fp-dark">Invite friends and earn rewards</h2>
              <p className="mt-1 text-xs text-fp-gray">Every unique click brings you closer to a free account.</p>
              <div className="mt-4">
                <ProgressBar
                  earned={referralProgress.earnings}
                  target={listing.discountedPrice}
                />
              </div>
              <p className="mt-3 text-[11px] text-fp-gray">
                IP filtering, rate limiting, and bot scoring protect against abuse.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}
