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
      {/* Hero */}
      <section className="border-b border-fp-border bg-white">
        <div className="container py-12 text-center">
          <h1 className="text-3xl font-bold text-fp-dark md:text-4xl">
            Marketplace for Gamers
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-fp-gray">
            Buy discounted gaming accounts with crypto. Every listing is 50% off marketplace price.
            Verified sellers, manual delivery after payment confirmation.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link href="/marketplace" className="btn-primary">
              Browse accounts
            </Link>
            <Link href="/dashboard" className="btn-secondary">
              Earn free accounts
            </Link>
          </div>
        </div>
      </section>

      {/* Game Categories */}
      <section className="border-b border-fp-border bg-fp-light-bg">
        <div className="container py-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-fp-dark">Games</h2>
            <Link href="/marketplace" className="text-sm font-medium text-fp-blue hover:text-fp-blue-hover">
              View all →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/marketplace?category=${encodeURIComponent(category)}`}
                className="flex flex-col items-center gap-2 rounded-lg border border-fp-border bg-white p-4 text-center shadow-card transition hover:shadow-card-hover hover:border-fp-blue"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fp-blue-light text-fp-blue">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 2zM10 15a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 15zM10 7a3 3 0 100 6 3 3 0 000-6zM15.657 5.404a.75.75 0 10-1.06-1.06l-1.061 1.06a.75.75 0 001.06 1.06l1.06-1.06zM6.464 14.596a.75.75 0 10-1.06-1.06l-1.06 1.06a.75.75 0 001.06 1.06l1.06-1.06zM18 10a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5A.75.75 0 0118 10zM5 10a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5A.75.75 0 015 10zM14.596 15.657a.75.75 0 001.06-1.06l-1.06-1.061a.75.75 0 10-1.06 1.06l1.06 1.06zM5.404 6.464a.75.75 0 001.06-1.06l-1.06-1.06a.75.75 0 10-1.06 1.06l1.06 1.06z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-fp-dark">{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="bg-white">
        <div className="container py-10">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-fp-dark">Popular accounts</h2>
            <Link href="/marketplace" className="text-sm font-medium text-fp-blue hover:text-fp-blue-hover">
              View all →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((listing) => (
              <ProductCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="border-t border-fp-border bg-fp-light-bg">
        <div className="container py-8">
          <div className="grid gap-6 text-center sm:grid-cols-3">
            {[
              { title: "Verified Sellers", desc: "All accounts imported from trusted sources" },
              { title: "Crypto Payments", desc: "Pay with BTC, ETH, or USDT" },
              { title: "Manual Delivery", desc: "Admin-reviewed before fulfillment" },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fp-blue-light text-fp-blue">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="font-semibold text-fp-dark">{item.title}</h3>
                <p className="text-sm text-fp-gray">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-fp-border bg-white">
        <div className="container py-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-fp-gray">© 2026 VaultGG. Gaming accounts marketplace.</p>
            <div className="flex gap-4 text-sm text-fp-gray">
              <Link href="/marketplace" className="hover:text-fp-blue">Terms</Link>
              <Link href="/marketplace" className="hover:text-fp-blue">Privacy</Link>
              <Link href="/marketplace" className="hover:text-fp-blue">Support</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
