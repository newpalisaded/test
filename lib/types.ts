export type AccountCategory =
  | "Valorant"
  | "League of Legends"
  | "Fortnite"
  | "Steam"
  | "Genshin Impact"
  | "Apex Legends";

export type AccountListing = {
  id: string;
  externalId: string;
  slug: string;
  title: string;
  category: AccountCategory;
  game: string;
  rank: string;
  level: number;
  originalPrice: number;
  discountedPrice: number;
  currency: "USD";
  description: string;
  imageUrl: string;
  tags: string[];
  seller: string;
  sellerVerified: boolean;
  available: boolean;
  featured: boolean;
  importedAt: string;
};

export type Review = {
  id: string;
  nickname: string;
  avatarUrl: string;
  rating: number;
  quote: string;
};

export type ReferralLink = {
  id: string;
  listingId: string;
  code: string;
  clicks: number;
  earnings: number;
  target: number;
  shareUrl: string;
  createdAt: string;
};

export type CryptoWallet = {
  coin: "BTC" | "ETH" | "USDT";
  network: string;
  address: string;
};

export type PaymentRequest = {
  id: string;
  listingId: string;
  accountTitle: string;
  buyerEmail: string;
  coin: CryptoWallet["coin"];
  totalUsd: number;
  txid?: string;
  status: "pending_payment" | "approved" | "rejected" | "delivered";
  createdAt: string;
};
