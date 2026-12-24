"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ScrollableTable from "@/components/ScrollableTable";
import { Spinner } from "@/components/ui/spinner";
import { H4 } from "@/components/datacite/Headings";
import { PrefixSelector } from "@/components/resolution-reports/PrefixSelector";
import { TrendChart } from "@/components/resolution-reports/TrendChart";
import { SummaryStatsBox } from "@/components/resolution-reports/SummaryStatsBox";
import { ReportSelector } from "@/components/resolution-reports/ReportSelector";
import {
  useEntityPrefixes,
  useResolutionReportDetail,
  useResolutionReportSummaries,
} from "@/data/resolution-reports";
import { RESOLUTION_REPORTS } from "@/constants";
import { buildTrendData } from "@/components/resolution-reports/utils";
import { asNumber } from "@/util";
import type { ChartMode, Entity, PrefixOption, ReportOption } from "@/types";

const PREFIX_PARAM = RESOLUTION_REPORTS.PREFIX_PARAM;
const REPORT_PARAM = RESOLUTION_REPORTS.REPORT_PARAM;
const MAX_DISPLAY_ROWS = 5_000;

function buildPrefixUrl(
  pathname: string,
  searchParams: URLSearchParams,
  prefix: string,
): string {
  const nextParams = new URLSearchParams(searchParams.toString());
  nextParams.set(PREFIX_PARAM, prefix);
  if (searchParams.has(PREFIX_PARAM) && searchParams.get(PREFIX_PARAM) !== prefix) {
    nextParams.delete(REPORT_PARAM);
  }
  return `${pathname}?${nextParams.toString()}`;
}

function buildReportUrl(
  pathname: string,
  searchParams: URLSearchParams,
  reportId: string,
): string {
  const nextParams = new URLSearchParams(searchParams.toString());
  nextParams.set(REPORT_PARAM, reportId);
  return `${pathname}?${nextParams.toString()}`;
}

export default function ResolutionReports({ entity }: { entity: Entity }) {
  const [chartMode, setChartMode] = useState<ChartMode>("total-resolutions");

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedPrefix = searchParams.get(PREFIX_PARAM);
  const selectedReportId = searchParams.get(REPORT_PARAM);
  const { data: prefixOptions = [], isLoading: isPrefixLoading, isError: isPrefixError } =
    useEntityPrefixes(entity);

  const selectedOption = useMemo(
    () => (
      prefixOptions.find((option) => option.prefix === selectedPrefix) ??
      prefixOptions[0]
    ),
    [prefixOptions, selectedPrefix],
  );

  // Fetch summaries
  const { data, isLoading, isError } = useResolutionReportSummaries(selectedOption?.prefix ?? "");

  // Derive report options and selected report
  const reportOptions = useMemo(() => {
    if (!data?.data) {
      return [];
    }

    return [...data.data]
      .sort((left, right) => right.attributes.period.localeCompare(left.attributes.period))
      .map((report) => ({
        id: report.id,
        period: report.attributes.period,
      }));
  }, [data?.data]);

  const selectedReport = useMemo(() => {
    if (reportOptions.length === 0) {
      return null;
    }

    return reportOptions.find((report) => report.id === selectedReportId) ?? reportOptions[0];
  }, [reportOptions, selectedReportId]);

  const {
    data: reportDetailResponse,
    isLoading: isDetailLoading,
    isError: isDetailError,
  } = useResolutionReportDetail(selectedReport?.id ?? "", {
    enabled: !!selectedReport,
  });

  const fullReportDetail = reportDetailResponse?.data ?? null;

  // Sync URL when prefix changes
  useEffect(() => {
    if (!selectedOption) return;
    if (selectedPrefix === selectedOption.prefix) return;
    router.replace(
      buildPrefixUrl(pathname, new URLSearchParams(searchParams.toString()), selectedOption.prefix),
      { scroll: false },
    );
  }, [selectedOption, selectedPrefix, pathname, searchParams, router]);

  // Sync URL when report changes
  useEffect(() => {
    if (!selectedReport) return;
    if (selectedPrefix !== selectedOption?.prefix) return;
    if (selectedReportId === selectedReport.id) return;

    router.replace(
      buildReportUrl(
        pathname,
        new URLSearchParams(searchParams.toString()),
        selectedReport.id,
      ),
      { scroll: false },
    );
  }, [selectedOption, selectedPrefix, selectedReport, selectedReportId, pathname, searchParams, router]);

  const chartData = useMemo(() => buildTrendData(data?.data ?? []), [data?.data]);

  const {
    successfulDoiRows,
    successfulDoiExportRows,
    failedDoiRows,
    failedDoiExportRows,
  } = useMemo(() => {
    const successfulDois = fullReportDetail?.attributes.topSuccessfulDois ?? [];
    const failedDois = fullReportDetail?.attributes.failedDois ?? [];
    const failedExportRows = failedDois.map((doi) => ({
      doi: doi.doi,
      resolutionCount: doi.resolutionCount,
      topReferrers: doi.topFailedReferrers?.join(", ") || "—",
    }));

    return {
      successfulDoiRows: successfulDois.slice(0, MAX_DISPLAY_ROWS).map((doi) => ({
        rowId: doi.doi,
        doi: (
          <Link
            href={`/dois/${doi.doi}?tab=resolution-metrics`}
            className="inline-flex items-center gap-1 font-bold text-datacite-blue-dark transition-colors hover:text-datacite-blue-light"
          >
            {doi.doi}
            <ArrowRight className="size-3.5" />
          </Link>
        ),
        resolutionCount: doi.resolutionCount,
      })),
      successfulDoiExportRows: successfulDois.map((doi) => ({
        doi: doi.doi,
        resolutionCount: doi.resolutionCount,
      })),
      failedDoiRows: failedExportRows.slice(0, MAX_DISPLAY_ROWS),
      failedDoiExportRows: failedExportRows,
    };
  }, [fullReportDetail]);

  const csvMonth = fullReportDetail?.attributes.period || "report";

  const handlePrefixSelect = (prefix: PrefixOption) => {
    router.replace(
      buildPrefixUrl(pathname, new URLSearchParams(searchParams.toString()), prefix.prefix),
      { scroll: false },
    );
  };

  const handleReportSelect = (report: ReportOption) => {
    router.replace(
      buildReportUrl(pathname, new URLSearchParams(searchParams.toString()), report.id),
      { scroll: false },
    );
  };

  const handleChartReportSelect = (reportId: string) => {
    router.replace(
      buildReportUrl(pathname, new URLSearchParams(searchParams.toString()), reportId),
      { scroll: false },
    );
  };

  if (entity.role !== "client" && entity.role !== "provider") {
    return <div className="text-sm text-muted-foreground">Resolution reports are not available for this entity.</div>;
  }

  if (isPrefixLoading) {
    return <div className="flex h-16 items-center justify-center"><Spinner className="text-muted-foreground" /></div>;
  }

  if (isPrefixError) {
    return <div className="text-sm text-muted-foreground">Unable to load prefixes.</div>;
  }

  if (!selectedOption) {
    return <div className="text-sm text-muted-foreground">No prefixes are available for this entity.</div>;
  }

  return (
    <div className="min-w-0 space-y-4">
      {/* Prefix Selector */}
      {prefixOptions.length > 1 ? (
        <PrefixSelector
          selectedOption={selectedOption}
          options={prefixOptions}
          onSelect={handlePrefixSelect}
          isLoading={isLoading}
        />
      ) : null}

      <Card className="min-w-0 border bg-white shadow-sm flex flex-col gap-8 py-6">
        <CardHeader className="min-w-0 px-6">
          <div className="flex min-w-0 flex-col gap-3">
            <CardTitle className="min-w-0">
              <H4>Resolutions trends</H4>
            </CardTitle>
            <TrendChart
              data={chartData}
              mode={chartMode}
              onModeChange={setChartMode}
              onSelectReport={handleChartReportSelect}
              isLoading={isLoading}
              isError={isError}
            />
          </div>
        </CardHeader>
      </Card>

      <Card className="border bg-white shadow-sm flex flex-col gap-0 py-0">
        <CardHeader className="px-6 py-4">
          <div className="flex flex-wrap items-center gap-4">
            <CardTitle className="min-w-0">
              <H4 className="font-semibold text-datacite-blue-dark">Resolutions in</H4>
            </CardTitle>
            <ReportSelector
              selectedReport={selectedReport}
              options={reportOptions}
              onSelect={handleReportSelect}
              isLoading={isLoading}
            />
          </div>
        </CardHeader>

        <CardContent className="px-0">
          {isLoading || isDetailLoading ? (
            <div className="flex h-16 items-center justify-center">
              <Spinner className="mx-auto my-auto text-muted-foreground" />
            </div>
          ) : isError ? (
            <div className="flex h-16 items-center justify-center text-sm text-muted-foreground">
              Unable to load available reports.
            </div>
          ) : reportOptions.length === 0 || !selectedReport ? (
            <div className="flex h-16 items-center justify-center text-sm text-muted-foreground">
              No reports are available for this prefix.
            </div>
          ) : isDetailError ? (
            <div className="flex h-16 items-center justify-center text-sm text-muted-foreground">
              Unable to load the selected report.
            </div>
          ) : selectedReport && fullReportDetail ? (
            <>
              <SummaryStatsBox metrics={fullReportDetail.attributes.summaryMetrics} />
              <div className="space-y-8 px-6 py-6">
                <div className="space-y-2">
                  <ScrollableTable
                    title="Most resolved DOIs"
                    columns={[
                      { header: "DOI", accessor: "doi" },
                      { header: "Resolutions", accessor: "resolutionCount", className: "text-right" },
                    ]}
                    data={successfulDoiRows}
                    rowKey="rowId"
                    csvFilename={`successful-dois-${csvMonth}.csv`}
                    csvRows={successfulDoiExportRows}
                    maxHeight="h-100"
                  />
                  {successfulDoiExportRows.length > MAX_DISPLAY_ROWS ? (
                    <p className="text-sm text-muted-foreground">
                      Showing the first {asNumber(MAX_DISPLAY_ROWS)} of {asNumber(successfulDoiExportRows.length)} rows. Export the CSV for all rows.
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <ScrollableTable
                    title="Failed resolutions"
                    columns={[
                      { header: "DOI", accessor: "doi" },
                      { header: "Resolutions", accessor: "resolutionCount", className: "text-right" },
                      { header: "Top Referrers", accessor: "topReferrers" },
                    ]}
                    data={failedDoiRows}
                    rowKey="doi"
                    csvFilename={`failed-doi-resolutions-${csvMonth}.csv`}
                    csvRows={failedDoiExportRows}
                    maxHeight="h-100"
                  />
                  {failedDoiExportRows.length > MAX_DISPLAY_ROWS ? (
                    <p className="text-sm text-muted-foreground">
                      Showing the first {asNumber(MAX_DISPLAY_ROWS)} of {asNumber(failedDoiExportRows.length)} rows. Export the CSV for all rows.
                    </p>
                  ) : null}
                </div>
              </div>
            </>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}