import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { categories, listings } from "@/lib/data";
import { fetchLztListings } from "@/lib/lzt";

export default async function HomePage() {
  const liveListings = await fetchLztListings({ limit: 6 });
  const displayListings = liveListings.length > 0 ? liveListings : listings;
  const featured = displayListings.filter((listing) => listing.featured).slice(0, 6);

  return (
    <main>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-br from-emerald-100 via-sky-100 to-white lg:block" />
        <div className="container relative grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              -50% on every imported listing
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
              Gaming accounts marketplace with crypto checkout and referral rewards.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Browse API-synced accounts, pay manually in BTC, ETH, or USDT, or unlock products for free by sharing referral links.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary" href="/marketplace">
                Browse accounts
              </Link>
              <Link className="btn-secondary" href="/marketplace#earn-free">
                Earn a free account
              </Link>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
              {["Verified imports", "Secure crypto process", "Manual delivery"].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <div className="text-lg font-bold text-slate-950">{item}</div>
                  <div className="mt-1">Built for review before fulfilment.</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl">
            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-emerald-300">
                  {liveListings.length > 0 ? "Live Lolz feed" : "Demo feed preview"}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs">10 min cache</span>
              </div>
              <div className="mt-6 space-y-4">
                {featured.slice(0, 3).map((listing) => (
                  <div key={listing.id} className="rounded-2xl bg-white/10 p-4">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-300">{listing.category}</p>
                        <p className="font-bold">{listing.title}</p>
                      </div>
                      <p className="font-black text-emerald-300">${listing.discountedPrice}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-600">Featured drops</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">Popular accounts</h2>
          </div>
          <Link href="/marketplace" className="font-semibold text-emerald-700 hover:text-emerald-800">
            View all listings
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((listing) => (
            <ProductCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <section className="container pb-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-black text-slate-950">Shop by game</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/marketplace?category=${encodeURIComponent(category)}`}
                className="rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
