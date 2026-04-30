import type { AccountListing } from "./types";

export const DISCOUNT_RATE = 0.5;
export const REFERRAL_CLICK_VALUE = 0.05;

export function getDiscountedPrice(originalPrice: number) {
  return Number((originalPrice * DISCOUNT_RATE).toFixed(2));
}

export function formatCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function referralClicksRequired(listing: AccountListing) {
  return Math.ceil(listing.discountedPrice / REFERRAL_CLICK_VALUE);
}

export function getReferralProgress(target: number, clicks: number) {
  const current = Number((clicks * REFERRAL_CLICK_VALUE).toFixed(2));
  const percentage = target === 0 ? 100 : Math.min(100, Math.round((current / target) * 100));

  return {
    current,
    target,
    percentage,
    remaining: Number(Math.max(target - current, 0).toFixed(2)),
    clicksRequired: Math.ceil(target / REFERRAL_CLICK_VALUE),
  };
}

export function formatDiscountedPrice(listing: AccountListing) {
  return formatCurrency(listing.discountedPrice);
}
