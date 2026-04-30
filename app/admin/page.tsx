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
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Admin panel</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Marketplace operations</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Review payments, manage wallets, monitor referral abuse signals, and keep account delivery manual until verification is complete.
          </p>
        </div>
        <Link href="/api/lzt/sync" className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm">
          Preview sync API
        </Link>
      </div>

      <section className="mt-6 grid gap-4 md:grid-cols-4">
        {statCards.map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold text-brand-700">{stat.detail}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-950">Payment verification queue</h2>
          <div className="mt-5 space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold text-slate-950">{order.accountTitle}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {order.buyerEmail} · {formatCurrency(order.totalUsd)} · {order.coin}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">TXID: {order.txid || "Waiting for buyer upload"}</p>
                  </div>
                  <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                    {order.status.replaceAll("_", " ")}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white">Approve</button>
                  <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Reject</button>
                  <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Mark delivered</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">Wallet addresses</h2>
            <div className="mt-4 space-y-3">
              {walletAddresses.map((wallet) => (
                <div key={wallet.coin} className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-950">{wallet.coin}</span>
                    <span className="text-xs font-bold uppercase text-brand-700">{wallet.network}</span>
                  </div>
                  <p className="mt-2 break-all font-mono text-xs text-slate-600">{wallet.address}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">Synced inventory</h2>
            <div className="mt-4 space-y-3">
              {listings.map((listing) => (
                <div key={listing.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <div>
                    <p className="font-semibold text-slate-950">{listing.title}</p>
                    <p className="text-sm text-slate-500">{listing.category}</p>
                  </div>
                  <span className="text-sm font-bold text-brand-700">{formatDiscountedPrice(listing)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
