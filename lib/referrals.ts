export const CLICK_REWARD_USD = 0.05;

type ReferralClickInput = {
  ip: string;
  userAgent: string;
};

export function isLikelyValidReferralClick({ ip, userAgent }: ReferralClickInput) {
  if (!ip || ip === "unknown") {
    return false;
  }

  if (!userAgent || /bot|crawler|spider|curl|wget/i.test(userAgent)) {
    return false;
  }

  return true;
}
