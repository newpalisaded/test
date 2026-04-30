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
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-6">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="relative h-96 overflow-hidden bg-gradient-to-br from-emerald-100 via-sky-100 to-indigo-100">
            <Image
              alt={listing.title}
              className="object-cover"
              fill
              src={listing.imageUrl}
              sizes="(min-width: 1024px) 55vw, 100vw"
              unoptimized
            />
          </div>
          <div className="space-y-6 p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
                  {listing.category}
                </p>
                <h1 className="mt-2 text-3xl font-black text-slate-950 md:text-5xl">{listing.title}</h1>
              </div>
              <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
                Verified seller
              </span>
            </div>
            <p className="text-lg leading-8 text-slate-600">{listing.description}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["Game", listing.game],
                ["Rank / Level", `${listing.rank} / Level ${listing.level}`],
                ["Seller", listing.sellerVerified ? "Verified seller" : "Marketplace seller"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
                  <p className="mt-2 font-bold text-slate-900">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Reviews reviews={reviews} />
      </section>

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-500">Discounted price</p>
              <p className="text-4xl font-black text-slate-950">{formatCurrency(listing.discountedPrice)}</p>
              <p className="mt-1 text-sm text-slate-400">
                <span className="line-through">{formatCurrency(listing.originalPrice)}</span>{" "}
                <span className="font-bold text-red-500">-50%</span>
              </p>
            </div>
            <span className="rounded-2xl bg-sky-50 px-4 py-3 text-sm font-bold text-sky-700">Crypto only</span>
          </div>

          <div className="mt-6 grid gap-3">
            <Link
              href={`/checkout/${listing.slug}`}
              className="rounded-2xl bg-emerald-500 px-5 py-4 text-center font-black text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
            >
              Buy with crypto
            </Link>
            <Link
              href="/dashboard"
              className="rounded-2xl border border-slate-200 px-5 py-4 text-center font-black text-slate-900 transition hover:border-sky-300 hover:text-sky-700"
            >
              Get this account for FREE
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-emerald-100 bg-emerald-50 p-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Referral progress</p>
          <h2 className="mt-3 text-2xl font-black text-slate-950">Invite friends and earn rewards!</h2>
          <p className="mt-2 text-slate-600">Every unique click brings you closer to a free account.</p>
          <div className="mt-5">
            <ProgressBar
              earned={referralProgress.earnings}
              target={listing.discountedPrice}
            />
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Unique click validation, IP filtering, rate limiting, and optional captcha are part of the anti-abuse
            design.
          </p>
        </div>
      </aside>
    </main>
  );
}

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}
