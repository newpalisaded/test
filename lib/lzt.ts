import { DISCOUNT_RATE, listings } from "./data";
import type { AccountListing } from "./types";

type LztCategoryItem = {
  item_id?: number;
  itemId?: number;
  id?: number;
  title?: string;
  description?: string;
  description_html?: string;
  price?: number | string;
  price_currency?: string;
  category?: string;
  category_name?: string;
  category_title?: string;
  game?: string;
  images?: Array<string | { url?: string; image_url?: string }>;
  preview?: string;
  preview_url?: string;
  item_origin?: string;
  origin?: string;
  account_level?: number | string;
  level?: number | string;
  item_state?: string;
  published_date?: number;
  created_at?: string;
};

type LztPayload = {
  items?: LztCategoryItem[] | Record<string, LztCategoryItem>;
  data?: LztCategoryItem[] | Record<string, LztCategoryItem>;
  list?: LztCategoryItem[] | Record<string, LztCategoryItem>;
};

export type SyncResult = {
  imported: number;
  unavailable: number;
  listings: AccountListing[];
};

type FetchLztListingsOptions = {
  limit?: number;
  page?: number;
};

const DEFAULT_LZT_ENDPOINT = "https://prod-api.lzt.market/category/all";
const DEFAULT_IMAGE_URL =
  "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80";

function stripHtml(value?: string) {
  return value?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getImageUrl(item: LztCategoryItem) {
  const firstImage = item.images?.[0];

  if (typeof firstImage === "string") {
    return firstImage;
  }

  return firstImage?.url ?? firstImage?.image_url ?? item.preview_url ?? item.preview ?? DEFAULT_IMAGE_URL;
}

function coerceItems(value: LztPayload[keyof LztPayload]) {
  if (!value) {
    return [];
  }

  return Array.isArray(value) ? value : Object.values(value);
}

function normalizeCategory(value?: string): AccountListing["category"] {
  const category = value?.toLowerCase() ?? "";

  if (category.includes("valorant") || category.includes("riot")) return "Valorant";
  if (category.includes("league")) return "League of Legends";
  if (category.includes("fortnite") || category.includes("epic")) return "Fortnite";
  if (category.includes("genshin") || category.includes("mihoyo")) return "Genshin Impact";
  if (category.includes("minecraft")) return "Minecraft";
  if (category.includes("apex")) return "Apex Legends";

  return "Steam";
}

function normalizeItem(item: LztCategoryItem, featured = false): AccountListing | null {
  const id = String(item.item_id ?? item.itemId ?? item.id ?? "");
  const price = Number(item.price);

  if (!id || !Number.isFinite(price)) {
    return null;
  }

  const categoryLabel = item.category_title ?? item.category_name ?? item.category ?? item.game;
  const category = normalizeCategory(categoryLabel);
  const title = item.title ?? `${category} gaming account`;
  const importedAt =
    item.created_at ??
    (item.published_date ? new Date(item.published_date * 1000).toISOString() : new Date().toISOString());

  return {
    id: `lzt-${id}`,
    externalId: id,
    slug: `${slugify(title)}-${id}`,
    title,
    game: item.game ?? categoryLabel ?? category,
    category,
    description:
      stripHtml(item.description_html) ??
      item.description ??
      "Imported from Lolz/LZT Market. Details are verified by admins before delivery.",
    originalPrice: price,
    discountedPrice: Number((price * DISCOUNT_RATE).toFixed(2)),
    currency: "USD",
    imageUrl: getImageUrl(item),
    tags: ["Live import", item.origin ?? item.item_origin ?? "Manual delivery"].filter(Boolean),
    sellerVerified: true,
    seller: "Lolz/LZT Market",
    rank: item.item_origin ?? item.origin ?? "API import",
    level: Number(item.account_level ?? item.level ?? 0),
    available: item.item_state !== "deleted",
    featured,
    importedAt,
  };
}

export async function fetchLztListings(options: FetchLztListingsOptions = {}): Promise<AccountListing[]> {
  const endpoint = process.env.LZT_MARKET_CATEGORY_URL ?? DEFAULT_LZT_ENDPOINT;
  const token = process.env.LZT_MARKET_TOKEN;

  if (!token) {
    return [];
  }

  const requestUrl = new URL(endpoint);
  requestUrl.searchParams.set("currency", "usd");
  requestUrl.searchParams.set("order_by", "pdate_to_down");
  requestUrl.searchParams.set("page", String(options.page ?? 1));

  const response = await fetch(requestUrl, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    next: { revalidate: 600 }
  });

  if (!response.ok) {
    throw new Error(`LZT Market sync failed with status ${response.status}`);
  }

  const payload = (await response.json()) as LztPayload;
  const rawItems = [
    ...coerceItems(payload.items),
    ...coerceItems(payload.data),
    ...coerceItems(payload.list),
  ];

  const seenIds = new Set<string>();
  const imported = rawItems
    .map((item, index) => normalizeItem(item, index < 6))
    .filter((listing): listing is AccountListing => {
      if (!listing || seenIds.has(listing.externalId)) {
        return false;
      }

      seenIds.add(listing.externalId);
      return true;
    });

  return typeof options.limit === "number" ? imported.slice(0, options.limit) : imported;
}

export async function getLiveLztListings(options?: FetchLztListingsOptions) {
  try {
    return await fetchLztListings(options);
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getMarketplaceListings(options?: FetchLztListingsOptions) {
  const imported = await getLiveLztListings(options);

  return imported.length > 0 ? imported : listings;
}

export async function syncLztMarket(): Promise<SyncResult> {
  const imported = await fetchLztListings();

  const importedIds = new Set(imported.map((item) => item.externalId));
  const unavailable = listings.filter((item) => item.externalId && !importedIds.has(item.externalId)).length;

  return {
    imported: imported.length,
    unavailable,
    listings: [...imported, ...listings]
  };
}
