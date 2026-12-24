"use client";

import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
} from "recharts";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Toolbar, ToolbarGroup } from "@/components/ui/toolbar";
import { Spinner } from "@/components/ui/spinner";
import { formatPeriodLabel } from "@/components/resolution-reports/utils";
import { RESOLUTION_REPORTS } from "@/constants";
import type { ResolutionTrendPoint, ChartMode } from "@/types";

const CHART_TOOLTIP_ORDER: Record<string, number> = {
  successfulResolutions: 0,
  failedResolutions: 1,
  uniqueDoiSuccesses: 0,
  uniqueDoiFailures: 1,
};

const axisNumberFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

type TooltipContentProps = React.ComponentProps<typeof ChartTooltipContent>;

function renderTooltipContent(
  props: Pick<TooltipContentProps, "active" | "label" | "payload">,
) {
  const sortedPayload = props.payload?.slice().sort((left, right) => {
    const leftPriority = CHART_TOOLTIP_ORDER[String(left.dataKey)] ?? Number.MAX_SAFE_INTEGER;
    const rightPriority = CHART_TOOLTIP_ORDER[String(right.dataKey)] ?? Number.MAX_SAFE_INTEGER;
    return leftPriority - rightPriority;
  });

  return (
    <ChartTooltipContent
      active={props.active}
      label={props.label}
      payload={sortedPayload}
      className="min-w-[12rem] gap-2 px-3 py-2 text-sm [&>div:last-child]:gap-2"
      labelFormatter={(label) => formatPeriodLabel(String(label))}
      labelClassName="text-base"
    />
  );
}

type TrendChartProps = {
  data: ResolutionTrendPoint[];
  mode: ChartMode;
  onModeChange: (mode: ChartMode) => void;
  onSelectReport?: (reportId: string) => void;
  isLoading?: boolean;
  isError?: boolean;
};

export function TrendChart({
  data,
  mode,
  onModeChange,
  onSelectReport,
  isLoading,
  isError,
}: TrendChartProps) {
  const [selectedChartReportId, setSelectedChartReportId] = useState<string>();
  const selectedChartIndex = data.findIndex((point) => point.id === selectedChartReportId);

  function handleChartClick(state: { activePayload?: Array<{ payload?: ResolutionTrendPoint }> }) {
    const reportId = state.activePayload?.[0]?.payload?.id;
    if (!reportId) return;
    setSelectedChartReportId(reportId);
    onSelectReport?.(reportId);
  }

  if (isLoading) {
    return (
      <div className="flex h-[320px] items-center justify-center">
        <Spinner className="mx-auto my-auto text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-[320px] items-center justify-center text-sm text-muted-foreground">
        Unable to load resolution reports.
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="flex h-[320px] items-center justify-center text-sm text-muted-foreground">
        No resolution report data is available for this prefix.
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-3">
      <Toolbar className="mx-auto w-fit max-w-full border rounded-[60px] bg-muted p-1 text-datacite-dark-blue">
        <ToolbarGroup className="min-w-0 flex-wrap items-center gap-1">
          {RESOLUTION_REPORTS.CHART_MODES.map((option) => {
            const isActive = mode === option.value;
            return (
              <Button
                key={option.value}
                type="button"
                size="lg"
                aria-pressed={isActive}
                onClick={() => onModeChange(option.value as ChartMode)}
                className={isActive
                  ? "rounded-full border bg-white font-semibold text-datacite-dark-blue shadow-xs hover:bg-white/90 border border-slate-400"
                  : "rounded-full border border-transparent bg-transparent font-semibold text-muted-foreground shadow-xs hover:bg-white/70 hover:text-foreground "
                }
              >
                {option.label}
              </Button>
            );
          })}
        </ToolbarGroup>
      </Toolbar>

      <ChartContainer
        config={RESOLUTION_REPORTS.CHART_CONFIG}
        className="aspect-auto h-[320px] w-full min-w-0 [&_*]:cursor-pointer"
      >
        <BarChart
          data={data}
          margin={{ top: 12, right: 12, left: 12, bottom: 0 }}
          accessibilityLayer
          onClick={handleChartClick}
        >
          <XAxis
            dataKey="period"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            minTickGap={24}
            tickFormatter={formatPeriodLabel}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => axisNumberFormatter.format(Number(value))}
          />
          {/* Keep Recharts' keyboard focus aligned with the last clicked month. */}
          <ChartTooltip
            content={renderTooltipContent}
            defaultIndex={selectedChartIndex >= 0 ? selectedChartIndex : undefined}
          />
          <ChartLegend
            iconType="square"
            wrapperStyle={{ paddingTop: 16 }}
            formatter={(value) => <span className="text-muted-foreground">{value}</span>}
          />
          <Bar
            dataKey={mode === "total-resolutions" ? "successfulResolutions" : "uniqueDoiSuccesses"}
            name={mode === "total-resolutions"
              ? RESOLUTION_REPORTS.CHART_CONFIG.successfulResolutions.label
              : RESOLUTION_REPORTS.CHART_CONFIG.uniqueDoiSuccesses.label}
            fill="var(--color-successfulResolutions)"
          />
          <Bar
            dataKey={mode === "total-resolutions" ? "failedResolutions" : "uniqueDoiFailures"}
            name={mode === "total-resolutions"
              ? RESOLUTION_REPORTS.CHART_CONFIG.failedResolutions.label
              : RESOLUTION_REPORTS.CHART_CONFIG.uniqueDoiFailures.label}
            fill="var(--color-failedResolutions)"
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
