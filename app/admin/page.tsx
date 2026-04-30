import Link from "next/link";
import { listings, orders, referralLinks, walletAddresses } from "@/lib/data";
import { formatCurrency, formatDiscountedPrice } from "@/lib/pricing";

const statCards = [
  { label: "Synced accounts", value: listings.length.toString(), detail: "LZT cache ready" },
  { label: "Pending payments", value: orders.filter((order) => order.status === "pending_payment").length.toString(), detail: "Needs TXID review" },
  { label: "Manual deliveries", value: orders.filter((order) => order.status !== "delivered").length.toString(), detail: "Admin controlled" },
  { label: "Referral campaigns", value: referralLinks.length.toString(), detail: "$0.05 / unique click" },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-fp-light-bg">
      {/* Header */}
      <div className="border-b border-fp-border bg-white">
        <div className="container flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-fp-dark">Admin Panel</h1>
            <p className="mt-1 text-sm text-fp-gray">
              Review payments, manage wallets, and monitor referrals.
            </p>
          </div>
          <Link href="/api/lzt/sync" className="rounded-md bg-fp-dark px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-opacity-90">
            Preview sync API
          </Link>
        </div>
      </div>

      <div className="container py-6">
        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-fp-border bg-white p-4 shadow-card">
              <p className="text-xs font-medium text-fp-gray">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold text-fp-dark">{stat.value}</p>
              <p className="mt-1 text-[11px] font-medium text-fp-blue">{stat.detail}</p>
            </div>
          ))}
        </section>

        {/* Content Grid */}
        <section className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Payment Queue */}
          <div className="rounded-lg border border-fp-border bg-white p-5 shadow-card">
            <h2 className="text-base font-bold text-fp-dark">Payment verification queue</h2>
            <div className="mt-4 space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="rounded-md border border-fp-border p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-fp-dark">{order.accountTitle}</p>
                      <p className="mt-0.5 text-xs text-fp-gray">
                        {order.buyerEmail} · {formatCurrency(order.totalUsd)} · {order.coin}
                      </p>
                      <p className="mt-0.5 text-[11px] text-fp-gray">TXID: {order.txid || "Waiting for buyer"}</p>
                    </div>
                    <span className="w-fit rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                      {order.status.replaceAll("_", " ")}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button className="rounded-md bg-fp-blue px-3 py-1.5 text-xs font-semibold text-white">Approve</button>
                    <button className="rounded-md border border-fp-border px-3 py-1.5 text-xs font-semibold text-fp-dark">Reject</button>
                    <button className="rounded-md border border-fp-border px-3 py-1.5 text-xs font-semibold text-fp-dark">Mark delivered</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Wallets */}
            <div className="rounded-lg border border-fp-border bg-white p-5 shadow-card">
              <h2 className="text-base font-bold text-fp-dark">Wallet addresses</h2>
              <div className="mt-3 space-y-2.5">
                {walletAddresses.map((wallet) => (
                  <div key={wallet.coin} className="rounded-md bg-fp-light-bg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-fp-dark">{wallet.coin}</span>
                      <span className="text-[10px] font-bold uppercase text-fp-blue">{wallet.network}</span>
                    </div>
                    <p className="mt-1.5 break-all font-mono text-[11px] text-fp-gray">{wallet.address}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inventory */}
            <div className="rounded-lg border border-fp-border bg-white p-5 shadow-card">
              <h2 className="text-base font-bold text-fp-dark">Synced inventory</h2>
              <div className="mt-3 space-y-2">
                {listings.map((listing) => (
                  <div key={listing.id} className="flex items-center justify-between rounded-md bg-fp-light-bg p-3">
                    <div>
                      <p className="text-sm font-medium text-fp-dark">{listing.title}</p>
                      <p className="text-[11px] text-fp-gray">{listing.category}</p>
                    </div>
                    <span className="text-sm font-bold text-fp-blue">{formatDiscountedPrice(listing)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
