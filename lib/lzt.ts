import { DISCOUNT_RATE, listings } from "./data";
import type { AccountListing } from "./types";

type LztCategoryItem = {
  item_id?: number;
  itemId?: number;
  title?: string;
  description?: string;
  price?: number | string;
  category?: string;
  game?: string;
  images?: string[];
};

export type SyncResult = {
  imported: number;
  unavailable: number;
  listings: AccountListing[];
};

function normalizeItem(item: LztCategoryItem): AccountListing | null {
  const id = String(item.item_id ?? item.itemId ?? "");
  const price = Number(item.price);

  if (!id || !Number.isFinite(price)) {
    return null;
  }

  return {
    id: `lzt-${id}`,
    externalId: id,
    slug: `imported-${id}`,
    title: item.title ?? "Imported gaming account",
    game: item.game ?? item.category ?? "Imported",
    category: (item.category ?? "Steam") as AccountListing["category"],
    description: item.description ?? "Imported from LZT Market. Details are verified by admins before delivery.",
    originalPrice: price,
    discountedPrice: Number((price * DISCOUNT_RATE).toFixed(2)),
    currency: "USD",
    imageUrl: item.images?.[0] ?? "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    tags: ["Imported", "Manual delivery"],
    sellerVerified: true,
    seller: "LZT Market",
    rank: "API import",
    level: 0,
    available: true,
    featured: false,
    importedAt: new Date().toISOString(),
  };
}

export async function syncLztMarket(): Promise<SyncResult> {
  const endpoint = process.env.LZT_MARKET_CATEGORY_URL;
  const token = process.env.LZT_MARKET_TOKEN;

  if (!endpoint) {
    return {
      imported: 0,
      unavailable: 0,
      listings
    };
  }

  const response = await fetch(endpoint, {
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    next: { revalidate: 600 }
  });

  if (!response.ok) {
    throw new Error(`LZT Market sync failed with status ${response.status}`);
  }

  const payload = await response.json();
  const rawItems: LztCategoryItem[] = payload.items ?? payload.data ?? [];
  const imported = rawItems.map(normalizeItem).filter(Boolean) as AccountListing[];

  const importedIds = new Set(imported.map((item) => item.externalId));
  const unavailable = listings.filter((item) => item.externalId && !importedIds.has(item.externalId)).length;

  return {
    imported: imported.length,
    unavailable,
    listings: [...imported, ...listings]
  };
}
