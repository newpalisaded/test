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
    <main className="min-h-screen bg-fp-light-bg">
      {/* Breadcrumb */}
      <div className="border-b border-fp-border bg-white">
        <div className="container py-3">
          <nav className="flex items-center gap-2 text-sm text-fp-gray">
            <Link href="/marketplace" className="hover:text-fp-blue">Marketplace</Link>
            <span>›</span>
            <Link href={`/products/${listing.slug}`} className="hover:text-fp-blue">{listing.title}</Link>
            <span>›</span>
            <span className="text-fp-dark">Checkout</span>
          </nav>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Payment Info */}
          <div className="rounded-lg border border-fp-border bg-white p-6 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wider text-fp-blue">Manual crypto checkout</p>
            <h1 className="mt-2 text-xl font-bold text-fp-dark">Complete your payment</h1>
            <p className="mt-2 text-sm text-fp-gray">
              Send the exact amount in crypto, then submit your TXID for manual verification.
              Account delivery starts after an admin confirms the payment.
            </p>

            {/* Amount Due */}
            <div className="mt-6 rounded-md bg-fp-dark p-5 text-white">
              <p className="text-xs text-gray-400">Amount due</p>
              <p className="mt-1 text-3xl font-bold">{formatCurrency(listing.discountedPrice)}</p>
              <p className="mt-1 text-xs text-gray-400">50% discounted marketplace price</p>
            </div>

            {/* Wallet Addresses */}
            <div className="mt-6 space-y-3">
              {walletAddresses.map((wallet) => (
                <div key={wallet.coin} className="rounded-md border border-fp-border p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-fp-gray">{wallet.network}</p>
                      <h2 className="text-base font-bold text-fp-dark">{wallet.coin}</h2>
                    </div>
                    <span className="rounded bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-700">
                      Accepted
                    </span>
                  </div>
                  <code className="mt-3 block overflow-x-auto rounded bg-fp-light-bg p-2.5 text-xs text-fp-dark">
                    {wallet.address}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* TXID Form */}
          <div className="h-fit rounded-lg border border-fp-border bg-white p-6 shadow-card">
            <h2 className="text-lg font-bold text-fp-dark">Submit TXID</h2>
            <form className="mt-4 space-y-4">
              <label className="block">
                <span className="text-xs font-medium text-fp-gray">Email address</span>
                <input
                  className="mt-1.5 w-full rounded-md border border-fp-border bg-fp-light-bg px-3 py-2.5 text-sm outline-none transition focus:border-fp-blue focus:bg-white"
                  placeholder="you@example.com"
                  type="email"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-fp-gray">Coin sent</span>
                <select className="mt-1.5 w-full rounded-md border border-fp-border bg-fp-light-bg px-3 py-2.5 text-sm outline-none transition focus:border-fp-blue focus:bg-white">
                  {walletAddresses.map((wallet) => (
                    <option key={wallet.coin}>{wallet.coin}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-fp-gray">Transaction hash (TXID)</span>
                <textarea
                  className="mt-1.5 h-24 w-full rounded-md border border-fp-border bg-fp-light-bg px-3 py-2.5 text-sm outline-none transition focus:border-fp-blue focus:bg-white"
                  placeholder="Paste your transaction hash"
                />
              </label>
              <button
                type="button"
                className="w-full rounded-md bg-fp-blue px-4 py-3 text-sm font-semibold text-white transition hover:bg-fp-blue-hover"
              >
                I Paid — Request Verification
              </button>
            </form>
            <div className="mt-4 rounded-md bg-amber-50 p-3 text-xs text-amber-800">
              Crypto payments are manually reviewed and are not reversible. Use the exact amount and network shown.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
