"use client";

import { useSearchParams } from "next/navigation";
import { Bar, BarChart, ReferenceDot, XAxis, YAxis } from "recharts";
import { H4 } from "@/components/datacite/Headings";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Spinner } from "@/components/ui/spinner";
import { RESOLUTION_REPORTS } from "@/constants";
import {
  useResolutionReportDetails,
  useResolutionReportSummaries,
} from "@/data/resolution-reports";
import { formatPeriodLabel } from "@/components/resolution-reports/utils";
import { asNumber } from "@/util";
import type { ResolutionReport, ResolutionReportSummary } from "@/types";

type Props = {
  doi: string;
  prefix?: string;
};

type UsagePoint = {
  period: string;
  successfulResolutions: number | null;
};

const USAGE_CHART_CONFIG = {
  successfulResolutions: RESOLUTION_REPORTS.CHART_CONFIG.successfulResolutions,
} as const;

function buildUsagePoints(
  reports: ResolutionReportSummary[],
  details: Array<ResolutionReport | undefined>,
  doi: string,
): UsagePoint[] {
  const normalizedDoi = doi.trim().toLowerCase();

  return reports.map((report, index) => {
    const resolutionCount = details[index]?.attributes.topSuccessfulDois.reduce<number | null>(
      (count, entry) => entry.doi.trim().toLowerCase() === normalizedDoi
        ? (count ?? 0) + entry.resolutionCount
        : count,
      null,
    ) ?? null;

    return {
      period: report.attributes.period,
      successfulResolutions: resolutionCount,
    };
  });
}

function useDoiUsageHistory(doi: string, prefix?: string) {
  const searchParams = useSearchParams();
  const isUsageTabActive = searchParams.get("tab") === "resolution-metrics";
  const enabled = isUsageTabActive && Boolean(prefix);

  const reportsQuery = useResolutionReportSummaries(prefix || "", { enabled });
  const reports = [...(reportsQuery.data?.data ?? [])].sort((left, right) =>
    left.attributes.period.localeCompare(right.attributes.period),
  );

  const detailQueries = useResolutionReportDetails(
    reports.map((report) => report.id),
    { enabled: enabled && reportsQuery.isSuccess },
  );

  const data = buildUsagePoints(
    reports,
    detailQueries.map((query) => query.data?.data),
    doi,
  );

  return {
    data,
    isEnabled: enabled,
    isLoading:
      enabled && (reportsQuery.isPending || detailQueries.some((query) => query.isPending)),
    isError:
      enabled && (reportsQuery.isError || detailQueries.some((query) => query.isError)),
  };
}

export default function DoiUsageTab({ doi, prefix }: Props) {
  const { data, isEnabled, isLoading, isError } = useDoiUsageHistory(doi, prefix);

  if (!isEnabled) {
    return null;
  }

  if (!prefix) {
    return (
      <Card className="border bg-white px-6 py-6 shadow-sm">
        <div className="flex h-[320px] items-center justify-center text-sm text-muted-foreground">
          No DOI prefix is available for usage metrics.
        </div>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="border bg-white px-6 py-6 shadow-sm">
        <div className="flex h-[320px] items-center justify-center">
          <Spinner className="mx-auto my-auto text-muted-foreground" />
        </div>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="border bg-white px-6 py-6 shadow-sm">
        <div className="flex h-[320px] items-center justify-center text-sm text-muted-foreground">
          Unable to load usage metrics for this DOI.
        </div>
      </Card>
    );
  }

  if (data.length === 0) {
    return (
      <Card className="border bg-white px-6 py-6 shadow-sm">
        <div className="flex h-[320px] items-center justify-center text-sm text-muted-foreground">
          No resolution reports are available for this DOI&apos;s prefix.
        </div>
      </Card>
    );
  }

  return (
    <Card className="min-w-0 border bg-white py-6 shadow-sm">
      <div className="min-w-0 px-6">
        <CardHeader className="px-0">
          <div className="flex items-center gap-4">
            <CardTitle className="min-w-0">
              <H4>Resolution trends</H4>
            </CardTitle>
          </div>
        </CardHeader>
        <ChartContainer config={USAGE_CHART_CONFIG} className="aspect-auto h-[320px] w-full min-w-0">
          <BarChart
            data={data}
            margin={{ top: 12, right: 12, left: 12, bottom: 0 }}
            accessibilityLayer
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
              hide={!data.some((point) => point.successfulResolutions !== null)}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value: number | string) => asNumber(Number(value))}
            />
            <ChartTooltip
              filterNull={false}
              content={(props) => {
                const point = data.find((item) => item.period === props.label);
                if (props.active && point?.successfulResolutions === null) {
                  return (
                    <div className="grid min-w-[12rem] gap-2 rounded-lg border bg-background px-3 py-2 text-sm shadow-xl">
                      <div className="text-base font-medium">{formatPeriodLabel(point.period)}</div>
                      <div className="text-muted-foreground">
                        Resolution data not available for this month or the DOI was not resolved.
                      </div>
                    </div>
                  );
                }
                return (
                  <ChartTooltipContent
                    active={props.active}
                    label={props.label}
                    payload={props.payload}
                    className="min-w-[12rem] gap-2 px-3 py-2 text-sm [&>div:last-child]:gap-2"
                    labelFormatter={(label) => formatPeriodLabel(String(label))}
                    labelClassName="text-base"
                  />
                );
              }}
            />
            <ChartLegend
              iconType="square"
              wrapperStyle={{ paddingTop: 16 }}
              formatter={(value) => <span className="text-muted-foreground">{value}</span>}
            />
            <Bar
              dataKey="successfulResolutions"
              name={USAGE_CHART_CONFIG.successfulResolutions.label}
              fill="var(--color-successfulResolutions)"
            />
            {data.filter((point) => point.successfulResolutions === null).map((point) => (
              <ReferenceDot
                key={point.period}
                x={point.period}
                y={0}
                r={0}
                label={{ value: "N/A", position: "top", className: "fill-muted-foreground text-xs" }}
              />
            ))}
          </BarChart>
        </ChartContainer>
        <p className="text-sm text-muted-foreground mt-4">
          Resolution data is not available for months marked with N/A. Either zero resolutions occurred or the DOI was not in the top 10,000 succcessfully resolved DOIs of its prefix for that month.
        </p>
      </div>
    </Card>
  );
}