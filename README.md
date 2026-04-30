# Gaming Accounts Marketplace

A Next.js marketplace MVP for gaming account listings inspired by G2G-style
flows. The app demonstrates imported LZT Market inventory, 50% display pricing,
manual crypto checkout, referral progress toward free accounts, customer review
sections, and admin oversight screens.

## Features

- Marketplace home page with featured accounts, search entry points, categories,
  and trust indicators.
- Product grid with filters for game, rank/level, and discounted price.
- Product detail pages with original price, 50% discounted price, referral
  progress, and seeded demo reviews.
- Manual crypto checkout page for BTC, ETH, and USDT with TXID submission
  instructions.
- User dashboard for orders, referral earnings, and active referral links.
- Admin panel mockup for account sync, wallet settings, pending payments,
  referral stats, and suspicious-user review.
- API route skeletons for LZT sync and referral click validation.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Environment Variables

Create a `.env.local` file when connecting real services:

```bash
LZT_MARKET_TOKEN=your_lzt_market_token
LZT_MARKET_CATEGORY_URL=https://prod-api.lzt.market/category
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Crypto wallet addresses are currently configured in `lib/data.ts` as placeholder
values. Replace them before accepting real payments.

## LZT Market Sync

`app/api/lzt/sync/route.ts` contains a sync route that calls the LZT Market
category endpoint through `lib/lzt.ts`, normalizes account data, and applies the
required marketplace discount:

```text
Displayed price = API price * 0.5
```

Production follow-up work should persist imported listings in PostgreSQL or
MongoDB, cache API responses in Redis, run this endpoint from a cron job every
10-30 minutes, avoid duplicate listings by external ID, and mark listings
unavailable when they disappear from LZT responses.

## Referral Tracking

`app/api/referrals/click/route.ts` documents the anti-abuse checks needed for
free-account referrals:

- unique IP validation per referral link
- user-agent validation
- rate limiting
- optional captcha or bot scoring

The UI uses `$0.05` earnings per validated click and unlocks an account once
referral earnings meet the discounted product price.

## Legal and Risk Notes

Selling gaming accounts can violate game terms of service. Before launch, add
clear Terms of Service, refund/no-refund crypto payment disclosures, account
ownership disclaimers, and fraud review processes. Manual account delivery is
intentionally modeled in the admin screen to avoid automatic fulfillment before
payment verification.
