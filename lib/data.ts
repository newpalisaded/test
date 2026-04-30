import type { AccountListing, CryptoWallet, PaymentRequest, ReferralLink, Review } from "./types";

export const DISCOUNT_RATE = 0.5;
export const REFERRAL_EARNING_PER_CLICK = 0.05;

export const walletAddresses: CryptoWallet[] = [
  {
    coin: "BTC",
    network: "Bitcoin",
    address: "bc1qexamplewalletaddressreplacebeforelaunch",
  },
  {
    coin: "ETH",
    network: "Ethereum",
    address: "0xExampleWalletAddressReplaceBeforeLaunch",
  },
  {
    coin: "USDT",
    network: "TRC20",
    address: "TExampleWalletAddressReplaceBeforeLaunch",
  },
];

export const reviews: Review[] = [
  {
    id: "review-shadowhunter",
    nickname: "ShadowHunter99",
    avatarUrl: "https://api.dicebear.com/8.x/bottts-neutral/svg?seed=ShadowHunter99",
    rating: 5,
    quote: "Got my account quickly, everything worked perfectly!",
  },
  {
    id: "review-cryptoninja",
    nickname: "CryptoNinja",
    avatarUrl: "https://api.dicebear.com/8.x/bottts-neutral/svg?seed=CryptoNinja",
    rating: 5,
    quote: "Best prices I have seen, highly recommend.",
  },
  {
    id: "review-eliteplayer",
    nickname: "ElitePlayerX",
    avatarUrl: "https://api.dicebear.com/8.x/bottts-neutral/svg?seed=ElitePlayerX",
    rating: 5,
    quote: "Smooth transaction, support responded fast.",
  },
];

export const listings: AccountListing[] = [
  {
    id: "lzt-valorant-immortal-29031",
    externalId: "29031",
    slug: "valorant-immortal-skins",
    title: "Valorant Immortal Account - Rare Skins Bundle",
    description:
      "High MMR Valorant profile with premium cosmetics, verified email access, and clean match history. Manual delivery after payment confirmation.",
    category: "Valorant",
    game: "Valorant",
    rank: "Immortal",
    level: 194,
    originalPrice: 120,
    discountedPrice: 60,
    imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
    tags: ["Immortal", "Rare skins", "Email access"],
    seller: "LZT Market",
    sellerVerified: true,
    currency: "USD",
    available: true,
    featured: true,
    importedAt: "2026-04-30T18:00:00.000Z",
  },
  {
    id: "lzt-lol-diamond-77210",
    externalId: "77210",
    slug: "league-diamond-champions",
    title: "League of Legends Diamond Account - 140 Champions",
    description:
      "Diamond-ranked League account with broad champion pool, multiple rune pages, and region-ready handoff instructions.",
    category: "League of Legends",
    game: "League of Legends",
    rank: "Diamond",
    level: 281,
    originalPrice: 90,
    discountedPrice: 45,
    imageUrl: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=80",
    tags: ["Diamond", "140 champions", "Ranked ready"],
    seller: "LZT Market",
    sellerVerified: true,
    currency: "USD",
    available: true,
    featured: true,
    importedAt: "2026-04-30T18:00:00.000Z",
  },
  {
    id: "lzt-fortnite-og-11249",
    externalId: "11249",
    slug: "fortnite-og-locker",
    title: "Fortnite OG Locker - Chapter 1 Cosmetics",
    description:
      "Collector-ready Fortnite account with legacy cosmetics and verified recovery details prepared for manual admin delivery.",
    category: "Fortnite",
    game: "Fortnite",
    rank: "Elite",
    level: 314,
    originalPrice: 180,
    discountedPrice: 90,
    imageUrl: "https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=1200&q=80",
    tags: ["OG locker", "Chapter 1", "Manual transfer"],
    seller: "LZT Market",
    sellerVerified: true,
    currency: "USD",
    available: true,
    featured: false,
    importedAt: "2026-04-30T18:00:00.000Z",
  },
  {
    id: "lzt-steam-cs2-prime-54002",
    externalId: "54002",
    slug: "cs2-prime-medals",
    title: "CS2 Prime Steam Account - Service Medals",
    description:
      "Prime-enabled Steam account for CS2 with service medals, clean VAC status, and fast manual transfer workflow.",
    category: "Steam",
    game: "Counter-Strike 2",
    rank: "Premier 18K",
    level: 62,
    originalPrice: 70,
    discountedPrice: 35,
    imageUrl: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=1200&q=80",
    tags: ["Prime", "Clean VAC", "Service medals"],
    seller: "LZT Market",
    sellerVerified: true,
    currency: "USD",
    available: true,
    featured: false,
    importedAt: "2026-04-30T18:00:00.000Z",
  },
  {
    id: "lzt-genshin-ar58-38112",
    externalId: "38112",
    slug: "genshin-ar58-legendary",
    title: "Genshin Impact AR58 - Legendary Characters",
    description:
      "Adventure Rank 58 account with premium characters, built teams, and inventory highlights imported from the marketplace feed.",
    category: "Genshin Impact",
    game: "Genshin Impact",
    rank: "AR58",
    level: 58,
    originalPrice: 160,
    discountedPrice: 80,
    imageUrl: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1200&q=80",
    tags: ["AR58", "Legendary characters", "Built teams"],
    seller: "LZT Market",
    sellerVerified: true,
    currency: "USD",
    available: true,
    featured: true,
    importedAt: "2026-04-30T18:00:00.000Z",
  },
  {
    id: "lzt-apex-predator-91837",
    externalId: "91837",
    slug: "apex-predator-heirloom",
    title: "Apex Legends Predator Account - Heirloom Ready",
    description:
      "Predator badge Apex profile with heirloom progress, rare banners, and admin-controlled delivery after verification.",
    category: "Apex Legends",
    game: "Apex Legends",
    rank: "Predator",
    level: 500,
    originalPrice: 210,
    discountedPrice: 105,
    imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    tags: ["Predator", "Heirloom progress", "Rare banners"],
    seller: "LZT Market",
    sellerVerified: true,
    currency: "USD",
    available: true,
    featured: false,
    importedAt: "2026-04-30T18:00:00.000Z",
  },
];

export const referralLinks: ReferralLink[] = listings.slice(0, 3).map((listing, index) => {
  const clicks = [420, 760, 1180][index] ?? 100;
  const earnings = Number((clicks * REFERRAL_EARNING_PER_CLICK).toFixed(2));

  return {
    id: `ref-${listing.slug}`,
    listingId: listing.id,
    code: `${listing.game.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${listing.externalId}`,
    clicks,
    earnings,
    target: listing.discountedPrice,
    shareUrl: `https://vaultgg.example/r/${listing.slug}-${listing.externalId}`,
    createdAt: "2026-04-30T18:15:00.000Z",
  };
});

export const orders: PaymentRequest[] = [
  {
    id: "ord-1001",
    listingId: "lzt-valorant-immortal-29031",
    accountTitle: "Valorant Immortal Account - Rare Skins Bundle",
    buyerEmail: "buyer@example.com",
    totalUsd: 60,
    coin: "USDT",
    txid: "0x7f3examplependingtxid",
    status: "pending_payment",
    createdAt: "2026-04-30T18:30:00.000Z",
  },
  {
    id: "ord-1000",
    listingId: "lzt-lol-diamond-77210",
    accountTitle: "League of Legends Diamond Account - 140 Champions",
    buyerEmail: "verified@example.com",
    totalUsd: 45,
    coin: "ETH",
    txid: "0xbeefexampleapprovedtxid",
    status: "approved",
    createdAt: "2026-04-30T17:20:00.000Z",
  },
];

export function formatCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function getListingBySlug(slug: string) {
  return listings.find((listing) => listing.slug === slug);
}

export function getListingById(id: string) {
  return listings.find((listing) => listing.id === id);
}

export function getStoredReferralProgress(listing: AccountListing) {
  const referral = referralLinks.find((link) => link.listingId === listing.id);
  const earnings = referral?.earnings ?? 0;
  const percent =
    listing.discountedPrice === 0 ? 100 : Math.min(100, Math.round((earnings / listing.discountedPrice) * 100));

  return {
    referral,
    earnings,
    percent,
    remaining: Math.max(0, listing.discountedPrice - earnings),
  };
}

export const categories = Array.from(new Set(listings.map((listing) => listing.category)));
