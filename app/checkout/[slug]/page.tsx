import Link from "next/link";
import { notFound } from "next/navigation";
import { getListingBySlug, walletAddresses } from "@/lib/data";
import { getMarketplaceListings } from "@/lib/lzt";
import { formatCurrency } from "@/lib/pricing";

interface CheckoutPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { slug } = await params;
  const marketplaceListings = await getMarketplaceListings();
  const listing = marketplaceListings.find((item) => item.slug === slug) ?? getListingBySlug(slug);

  if (!listing) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link href={`/products/${listing.slug}`} className="text-sm font-semibold text-emerald-700">
          Back to account
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Manual crypto checkout</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950">Complete your payment</h1>
          <p className="mt-3 text-slate-600">
            Send the exact amount in crypto, then submit your TXID for manual verification. Account delivery starts
            after an admin confirms the payment.
          </p>

          <div className="mt-8 rounded-2xl bg-slate-950 p-6 text-white">
            <p className="text-sm text-slate-300">Amount due</p>
            <p className="mt-1 text-4xl font-black">{formatCurrency(listing.discountedPrice)}</p>
            <p className="mt-2 text-sm text-slate-400">50% discounted marketplace price</p>
          </div>

          <div className="mt-8 space-y-4">
            {walletAddresses.map((wallet) => (
              <div key={wallet.coin} className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-500">{wallet.network}</p>
                    <h2 className="text-xl font-bold text-slate-950">{wallet.coin}</h2>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    Accepted
                  </span>
                </div>
                <code className="mt-4 block overflow-x-auto rounded-xl bg-slate-100 p-3 text-sm text-slate-800">
                  {wallet.address}
                </code>
              </div>
            ))}
          </div>
        </section>

        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-slate-950">Submit TXID</h2>
          <form className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Email address</span>
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-emerald-200 focus:ring-4"
                placeholder="you@example.com"
                type="email"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Coin sent</span>
              <select className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-emerald-200 focus:ring-4">
                {walletAddresses.map((wallet) => (
                  <option key={wallet.coin}>{wallet.coin}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Transaction hash (TXID)</span>
              <textarea
                className="mt-2 h-28 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-emerald-200 focus:ring-4"
                placeholder="Paste your transaction hash"
              />
            </label>
            <button
              type="button"
              className="w-full rounded-2xl bg-emerald-600 px-5 py-4 font-black text-white shadow-sm transition hover:bg-emerald-700"
            >
              I Paid - Request Verification
            </button>
          </form>
          <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
            Crypto payments are manually reviewed and are not reversible. Use the exact amount and network shown above.
          </div>
        </aside>
      </div>
    </main>
  );
}
