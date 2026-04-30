import { formatCurrency, getReferralProgress } from "@/lib/pricing";

type ProgressBarProps = {
  earned: number;
  target: number;
};

export function ProgressBar({ earned, target }: ProgressBarProps) {
  const progress = getReferralProgress(earned, target);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
        <span>{formatCurrency(earned)} earned</span>
        <span>{formatCurrency(target)} target</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500"
          style={{ width: `${progress}%` }}
          aria-label={`Referral progress ${progress}%`}
        />
      </div>
    </div>
  );
}
