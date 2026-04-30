import Link from "next/link";

import { formatCurrency, listings, referralLinks } from "@/lib/data";

export default function DashboardPage() {
  const activeLinks = referralLinks.map((link) => {
    const listing = listings.find((item) => item.id === link.listingId);

    return { ...link, listing };
  });

  return (
    <main className="min-h-screen bg-fp-light-bg">
      <div className="border-b border-fp-border bg-white">
        <div className="container py-6">
          <h1 className="text-2xl font-bold text-fp-dark">Dashboard</h1>
          <p className="mt-1 text-sm text-fp-gray">
            Track orders, referral earnings, and active unlock links.
          </p>
        </div>
      </div>

      <div className="container py-6">
        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-fp-border bg-white p-5 shadow-card">
            <p className="text-xs font-medium text-fp-gray">Pending orders</p>
            <p className="mt-2 text-3xl font-bold text-fp-dark">2</p>
            <p className="mt-1 text-xs text-fp-gray">Awaiting payment verification</p>
          </div>
          <div className="rounded-lg border border-fp-border bg-white p-5 shadow-card">
            <p className="text-xs font-medium text-fp-gray">Referral earnings</p>
            <p className="mt-2 text-3xl font-bold text-fp-blue">$14.70</p>
            <p className="mt-1 text-xs text-fp-gray">$0.05 per validated click</p>
          </div>
          <div className="rounded-lg border border-fp-border bg-white p-5 shadow-card">
            <p className="text-xs font-medium text-fp-gray">Delivered accounts</p>
            <p className="mt-2 text-3xl font-bold text-fp-dark">1</p>
            <p className="mt-1 text-xs text-fp-gray">Manual delivery completed</p>
          </div>
        </section>

        {/* Referral Table */}
        <section className="mt-6 rounded-lg border border-fp-border bg-white p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-fp-dark">Active referral links</h2>
              <p className="text-xs text-fp-gray">Share links to earn free accounts</p>
            </div>
            <Link href="/marketplace" className="btn-secondary">
              Find more accounts
            </Link>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-fp-border text-[11px] uppercase tracking-wider text-fp-gray">
                <tr>
                  <th className="px-3 py-2.5">Account</th>
                  <th className="px-3 py-2.5">Clicks</th>
                  <th className="px-3 py-2.5">Earned</th>
                  <th className="px-3 py-2.5">Goal</th>
                  <th className="px-3 py-2.5">Referral link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-fp-border">
                {activeLinks.map((link) => (
                  <tr key={link.id} className="hover:bg-fp-light-bg">
                    <td className="px-3 py-3 font-medium text-fp-dark">{link.listing?.title}</td>
                    <td className="px-3 py-3 text-fp-gray">{link.clicks}</td>
                    <td className="px-3 py-3 font-medium text-fp-blue">{formatCurrency(link.earnings)}</td>
                    <td className="px-3 py-3 text-fp-gray">{formatCurrency(link.target)}</td>
                    <td className="px-3 py-3 font-mono text-[11px] text-fp-blue">
                      https://vaultgg.example/r/{link.code}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
