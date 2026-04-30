import { ProductCard } from "@/components/product-card";
import { categories, listings } from "@/lib/data";
import { getLiveLztListings } from "@/lib/lzt";

type MarketplacePageProps = {
  searchParams?: {
    category?: string;
    q?: string;
    max?: string;
  };
};

export default async function MarketplacePage({ searchParams }: MarketplacePageProps) {
  const liveListings = await getLiveLztListings();
  const marketplaceListings = liveListings.length > 0 ? liveListings : listings;
  const marketplaceCategories = Array.from(new Set(marketplaceListings.map((listing) => listing.category)));
  const activeCategory = searchParams?.category;
  const query = searchParams?.q?.toLowerCase().trim() ?? "";
  const maxPrice = searchParams?.max ? Number(searchParams.max) : undefined;

  const filteredListings = marketplaceListings.filter((listing) => {
    const matchesCategory = !activeCategory || listing.category === activeCategory;
    const matchesQuery =
      !query ||
      listing.title.toLowerCase().includes(query) ||
      listing.game.toLowerCase().includes(query) ||
      listing.rank.toLowerCase().includes(query);
    const matchesPrice = !maxPrice || listing.discountedPrice <= maxPrice;

    return matchesCategory && matchesQuery && matchesPrice;
  });

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-[2rem] bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 p-8 text-white shadow-2xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">Marketplace</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Discounted gaming accounts</h1>
          <p className="mt-4 text-lg text-slate-300">
            Browse imported listings with transparent 50% pricing, manual crypto checkout, and referral
            unlock options.
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-black text-slate-950">Filters</h2>
          <form className="mt-5 flex flex-col gap-4">
            <label className="text-sm font-bold text-slate-700" htmlFor="q">
              Search
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                defaultValue={searchParams?.q}
                id="q"
                name="q"
                placeholder="Game, rank, title..."
              />
            </label>
            <label className="text-sm font-bold text-slate-700" htmlFor="category">
              Game
              <select
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                defaultValue={activeCategory}
                id="category"
                name="category"
              >
                <option value="">All games</option>
                {marketplaceCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-bold text-slate-700" htmlFor="max">
              Max discounted price
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                defaultValue={searchParams?.max}
                id="max"
                min="1"
                name="max"
                placeholder="100"
                type="number"
              />
            </label>
            <button className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-800">
              Apply filters
            </button>
          </form>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-slate-950">{filteredListings.length} accounts found</h2>
              <p className="text-sm text-slate-500">Verified seller, secure payment, manual delivery.</p>
            </div>
            <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600">
              Every listing is -50%
            </span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredListings.map((listing) => (
              <ProductCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
