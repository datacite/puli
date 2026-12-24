import { CircleCheck, CircleX } from "lucide-react";
import type { ResolutionReportSummaryMetrics } from "@/types";
import { asNumber } from "@/util";

type SummaryStatsBoxProps = {
  metrics: ResolutionReportSummaryMetrics;
};

export function SummaryStatsBox({ metrics }: SummaryStatsBoxProps) {
  const { totalAttemptedResolutions, successfulResolutions, failedResolutions } = metrics;
  const percentOfTotal = (value: number) =>
    totalAttemptedResolutions === 0
      ? "—"
      : `${((value / totalAttemptedResolutions) * 100).toFixed(1)}%`;

  return (
    <div className="grid divide-y divide-slate-200 border-y border-slate-200 text-datacite-blue-dark md:grid-cols-3 md:divide-x md:divide-y-0">
      <div className="px-6 py-6">
        <div className="font-semibold">Total resolutions</div>
        <div className="mt-1 text-4xl font-semibold">{asNumber(totalAttemptedResolutions)}</div>
      </div>
      <div className="px-6 py-6">
        <div className="flex items-center gap-2 font-semibold">
          <CircleCheck aria-hidden="true" className="size-5" />
          Successful resolutions
        </div>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-3">
          <span className="text-4xl font-semibold">{asNumber(successfulResolutions)}</span>
          <span className="text-slate-600 text-lg">{percentOfTotal(successfulResolutions)} of total</span>
        </div>
        <div className="mt-1 text-lg">
          across <strong>{asNumber(metrics.uniqueDoiSuccesses)}</strong> different DOIs
        </div>
      </div>
      <div className="px-6 py-6">
        <div className="flex items-center gap-2 font-semibold">
          <CircleX aria-hidden="true" className="size-5 fill-datacite-blue-dark stroke-white" />
          Failed resolutions
        </div>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-3">
          <span className="text-4xl font-semibold">{asNumber(failedResolutions)}</span>
          <span className="text-slate-600 text-lg">{percentOfTotal(failedResolutions)} of total</span>
        </div>
        <div className="mt-1 text-lg">
          across <strong>{asNumber(metrics.uniqueDoiFailures)}</strong> different DOIs
        </div>
      </div>
    </div>
  );
}
