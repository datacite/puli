import { useQueries, useQuery as useTanstackQuery } from "@tanstack/react-query";
import { API_URL_DATACITE_STAGE } from "@/constants";
import { fetchDatacite } from "@/util";
import type {
  Entity,
  PrefixOption,
  ResolutionReport,
  ResolutionReportCollectionDocument,
  ResolutionReportSummary,
} from "@/types";

const RESOLUTION_REPORTS_URL = `${API_URL_DATACITE_STAGE}/resolution-reports`;

type ResolutionReportQueryOptions = {
  enabled?: boolean;
};

function buildResolutionReportDetailQuery(
  id: string,
  options?: ResolutionReportQueryOptions,
) {
  return {
    queryKey: ["resolution-report-detail", id],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchResolutionReportDetail(id, signal),
    enabled: options?.enabled ?? !!id,
    staleTime: Infinity,
  };
}

export async function fetchResolutionReportSummaries(
  prefix: string,
): Promise<ResolutionReportCollectionDocument> {
  const normalizedPrefix = prefix.trim();
  if (!normalizedPrefix) throw new Error("A prefix is required to fetch resolution reports.");

  const params = new URLSearchParams({ prefix: normalizedPrefix });
  const response = await fetch(`${RESOLUTION_REPORTS_URL}?${params}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch resolution reports (HTTP ${response.status}).`);
  }

  const document = await response.json() as {
    data?: ResolutionReportSummary[];
    meta?: { total?: number };
  };
  if (!Array.isArray(document.data) || !document.meta ||
      typeof document.meta.total !== "number" ||
      !Number.isInteger(document.meta.total) || document.meta.total < 0 ||
      document.data.some((report) => report.attributes?.prefix !== normalizedPrefix)) {
    throw new Error("Invalid resolution report collection response.");
  }
  return { data: document.data, meta: { total: document.meta.total } };
}

export async function fetchResolutionReportDetail(id: string, signal?: AbortSignal) {
  const response = await fetch(
    `${RESOLUTION_REPORTS_URL}/${encodeURIComponent(id)}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch resolution report detail (HTTP ${response.status}).`);
  }

  return response.json() as Promise<{ data: ResolutionReport }>;
}

export function useResolutionReportSummaries(prefix: string, options?: ResolutionReportQueryOptions) {
  return useTanstackQuery({
    queryKey: ["resolution-reports", prefix],
    queryFn: () => fetchResolutionReportSummaries(prefix),
    enabled: (options?.enabled ?? true) && !!prefix,
    staleTime: Infinity,
  });
}

export async function fetchEntityPrefixes(id: string, role: "client" | "provider"): Promise<PrefixOption[]> {
  const path = `${role === "client" ? "clients" : "providers"}/${encodeURIComponent(id)}`;
  const response = await fetchDatacite(path);
  if (!response.ok) {
    throw new Error("Failed to fetch entity prefixes.");
  }

  const document = await response.json() as {
    data?: { relationships?: { prefixes?: { data?: Array<{ id: string }> } } };
  };
  const relationship = document.data?.relationships?.prefixes;
  if (!Array.isArray(relationship?.data)) {
    throw new Error("Invalid entity prefix response.");
  }

  const prefixes = relationship.data.map((item) => {
    if (!item || typeof item.id !== "string" || !item.id) {
      throw new Error("Invalid entity prefix response.");
    }
    return item.id;
  });

  return [...new Set(prefixes)]
    .sort((left, right) => left.localeCompare(right))
    .map((prefix) => ({ prefix }));
}

export function useEntityPrefixes(entity: Entity) {
  const role = entity.role === "client" || entity.role === "provider" ? entity.role : null;
  return useTanstackQuery({
    queryKey: ["entity-prefixes", role, entity.id],
    queryFn: () => {
      if (!role) throw new Error("This entity does not support prefix lookup.");
      return fetchEntityPrefixes(entity.id, role);
    },
    enabled: !!role,
    staleTime: 5 * 60 * 1000,
  });
}

export function useResolutionReportDetail(
  id: string,
  options?: ResolutionReportQueryOptions,
) {
  return useTanstackQuery(buildResolutionReportDetailQuery(id, options));
}

export function useResolutionReportDetails(
  ids: string[],
  options?: ResolutionReportQueryOptions,
) {
  return useQueries({
    queries: ids.map((id) => buildResolutionReportDetailQuery(id, options)),
  });
}
