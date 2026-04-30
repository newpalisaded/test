import { formatCurrency, getReferralProgress } from "@/lib/pricing";

type ProgressBarProps = {
  earned: number;
  target: number;
};

export function ProgressBar({ earned, target }: ProgressBarProps) {
  const { percentage } = getReferralProgress(target, Math.round(earned / 0.05));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-medium text-fp-gray">
        <span>{formatCurrency(earned)} earned</span>
        <span>{formatCurrency(target)} target</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-fp-light-bg">
        <div
          className="h-full rounded-full bg-fp-blue"
          style={{ width: `${percentage}%` }}
          aria-label={`Referral progress ${percentage}%`}
        />
      </div>
      <p className="text-right text-[11px] font-medium text-fp-blue">{percentage}%</p>
    </div>
  );
}
