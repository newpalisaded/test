import { ProductCard } from "@/components/product-card";
import { categories, listings } from "@/lib/data";
import { getLiveLztListings } from "@/lib/lzt";

type SearchParams = {
  category?: string;
  q?: string;
  max?: string;
};

type MarketplacePageProps = {
  searchParams?: Promise<SearchParams>;
};

export default async function MarketplacePage({ searchParams }: MarketplacePageProps) {
  const params: SearchParams = searchParams ? await searchParams : {};
  const liveListings = await getLiveLztListings();
  const marketplaceListings = liveListings.length > 0 ? liveListings : listings;
  const marketplaceCategories = Array.from(new Set(marketplaceListings.map((listing) => listing.category)));
  const activeCategory = params.category;
  const query = params.q?.toLowerCase().trim() ?? "";
  const maxPrice = params.max ? Number(params.max) : undefined;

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
    <main className="bg-fp-light-bg min-h-screen">
      {/* Page Header */}
      <section className="border-b border-fp-border bg-white">
        <div className="container py-6">
          <h1 className="text-2xl font-bold text-fp-dark">Marketplace</h1>
          <p className="mt-1 text-sm text-fp-gray">
            Browse {marketplaceListings.length} gaming accounts with 50% discount
          </p>
        </div>
      </section>

      <div className="container py-6">
        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          {/* Sidebar Filters */}
          <aside className="h-fit rounded-lg border border-fp-border bg-white p-5 shadow-card">
            <h2 className="text-sm font-bold text-fp-dark">Filters</h2>
            <form className="mt-4 flex flex-col gap-4">
              <label className="block">
                <span className="text-xs font-medium text-fp-gray">Search</span>
                <input
                  className="mt-1.5 w-full rounded-md border border-fp-border bg-fp-light-bg px-3 py-2 text-sm outline-none transition focus:border-fp-blue focus:bg-white"
                  defaultValue={params.q}
                  name="q"
                  placeholder="Game, rank, title..."
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-fp-gray">Game</span>
                <select
                  className="mt-1.5 w-full rounded-md border border-fp-border bg-fp-light-bg px-3 py-2 text-sm outline-none transition focus:border-fp-blue focus:bg-white"
                  defaultValue={activeCategory}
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
              <label className="block">
                <span className="text-xs font-medium text-fp-gray">Max price</span>
                <input
                  className="mt-1.5 w-full rounded-md border border-fp-border bg-fp-light-bg px-3 py-2 text-sm outline-none transition focus:border-fp-blue focus:bg-white"
                  defaultValue={params.max}
                  min="1"
                  name="max"
                  placeholder="$100"
                  type="number"
                />
              </label>
              <button className="rounded-md bg-fp-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-fp-blue-hover">
                Apply
              </button>
            </form>

            {/* Category quick links */}
            <div className="mt-6 border-t border-fp-border pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-fp-gray">Categories</h3>
              <div className="mt-3 flex flex-col gap-1">
                {categories.map((category) => (
                  <a
                    key={category}
                    href={`/marketplace?category=${encodeURIComponent(category)}`}
                    className={`rounded px-2 py-1.5 text-sm transition hover:bg-fp-light-bg ${
                      activeCategory === category
                        ? "font-semibold text-fp-blue bg-fp-blue-light"
                        : "text-fp-dark"
                    }`}
                  >
                    {category}
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-fp-gray">
                <span className="font-semibold text-fp-dark">{filteredListings.length}</span> accounts found
              </p>
              <span className="rounded bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                All listings -50%
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredListings.map((listing) => (
                <ProductCard key={listing.id} listing={listing} />
              ))}
            </div>
            {filteredListings.length === 0 && (
              <div className="rounded-lg border border-fp-border bg-white p-12 text-center">
                <p className="text-fp-gray">No accounts match your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
