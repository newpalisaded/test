import { NextResponse } from "next/server";
import { CLICK_REWARD_USD, isLikelyValidReferralClick } from "@/lib/referrals";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  const userAgent = request.headers.get("user-agent") ?? "";

  if (
    !body.referralCode ||
    !body.accountId ||
    !isLikelyValidReferralClick({ ip, userAgent })
  ) {
    return NextResponse.json(
      { accepted: false, reason: "Referral click failed validation" },
      { status: 400 },
    );
  }

  return NextResponse.json({
    accepted: true,
    rewardUsd: CLICK_REWARD_USD,
    note: "Persist referral clicks with unique IP/session keys and rate limits before production.",
  });
}
