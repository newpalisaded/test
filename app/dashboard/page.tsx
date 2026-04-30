import Link from "next/link";

import { formatCurrency, listings, referralLinks } from "@/lib/data";

export default function DashboardPage() {
  const activeLinks = referralLinks.map((link) => {
    const listing = listings.find((item) => item.id === link.listingId);

    return { ...link, listing };
  });

  return (
    <main className="container py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">User dashboard</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">Orders and referrals</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Track manual crypto orders, referral earnings, and active unlock links from one place.
        </p>
      </div>

      <section className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <p className="text-sm font-semibold text-slate-500">Pending orders</p>
          <p className="mt-3 text-4xl font-black text-slate-950">2</p>
          <p className="mt-2 text-sm text-slate-500">Awaiting admin payment verification.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <p className="text-sm font-semibold text-slate-500">Referral earnings</p>
          <p className="mt-3 text-4xl font-black text-emerald-600">$14.70</p>
          <p className="mt-2 text-sm text-slate-500">$0.05 is credited per validated click.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <p className="text-sm font-semibold text-slate-500">Delivered accounts</p>
          <p className="mt-3 text-4xl font-black text-slate-950">1</p>
          <p className="mt-2 text-sm text-slate-500">Manual delivery completed by support.</p>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-slate-950">Active referral links</h2>
            <p className="text-sm text-slate-500">Share links and monitor progress toward free accounts.</p>
          </div>
          <Link href="/marketplace" className="btn-secondary">
            Find more accounts
          </Link>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Account</th>
                <th className="px-4 py-3">Clicks</th>
                <th className="px-4 py-3">Earned</th>
                <th className="px-4 py-3">Goal</th>
                <th className="px-4 py-3">Referral link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {activeLinks.map((link) => (
                <tr key={link.id}>
                  <td className="px-4 py-4 font-semibold text-slate-900">{link.listing?.title}</td>
                  <td className="px-4 py-4 text-slate-600">{link.clicks}</td>
                  <td className="px-4 py-4 text-emerald-600">{formatCurrency(link.earnings)}</td>
                  <td className="px-4 py-4 text-slate-600">{formatCurrency(link.target)}</td>
                  <td className="px-4 py-4 font-mono text-xs text-brand-700">
                    https://vaultgg.example/r/{link.code}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
