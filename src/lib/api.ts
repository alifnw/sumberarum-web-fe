import type {
  ApiCollection,
  ApiResult,
  BudgetSummary,
  Institution,
  NewsArticle,
  Official,
  ProfileSection,
  Project,
  PublicDocument,
  Service,
  SitePayload,
  SiteSettings,
  Umkm,
} from "@/lib/types";

const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
  "http://127.0.0.1:8000";
const BUNDLED_FALLBACKS_ENABLED =
  process.env.NODE_ENV !== "production" &&
  (() => {
    try {
      return ["127.0.0.1", "localhost", "::1"].includes(
        new URL(PUBLIC_API_URL).hostname,
      );
    } catch {
      return false;
    }
  })();

export const apiPaths = {
  home: "/api/v1/home",
  site: "/api/v1/site-settings",
  profile: "/api/v1/profile",
  officials: "/api/v1/officials",
  services: "/api/v1/services",
  institutions: "/api/v1/institutions",
  news: "/api/v1/news",
  umkms: "/api/v1/umkm",
  projects: "/api/v1/transparency/projects",
  documents: "/api/v1/transparency/documents",
  budgets: "/api/v1/transparency/summary",
  complaints: "/api/v1/contact-messages",
} as const;

type FetchOptions = RequestInit & {
  revalidate?: number;
};

class ApiError extends Error {
  status: number;

  constructor(status: number, statusText: string) {
    super(`API ${status}: ${statusText}`);
    this.name = "ApiError";
    this.status = status;
  }
}

function normalizeMediaUrls(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalizeMediaUrls);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [
        key,
        ["url", "download_url"].includes(key) &&
        typeof item === "string" &&
        item.startsWith("/")
          ? `${PUBLIC_API_URL}${item}`
          : normalizeMediaUrls(item),
      ]),
    );
  }
  return value;
}

async function request<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { revalidate = 60, ...init } = options;
  const response = await fetch(`${PUBLIC_API_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...init.headers,
    },
    next: init.cache === "no-store" ? undefined : { revalidate },
  });

  if (!response.ok) {
    throw new ApiError(response.status, response.statusText);
  }

  const payload = (await response.json()) as T;
  return normalizeMediaUrls(payload) as T;
}

export async function getCollection<T>(
  path: string,
  fallback: T[] = [],
  query?: Record<string, string | number | undefined>,
): Promise<ApiResult<ApiCollection<T>>> {
  const search = new URLSearchParams();
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") search.set(key, String(value));
  });
  const url = search.size ? `${path}?${search}` : path;

  try {
    const payload = await request<ApiCollection<T>>(url);
    return { data: payload, source: "api" };
  } catch (error) {
    const status = error instanceof ApiError ? error.status : undefined;
    return {
      data: { data: status === 404 ? [] : fallback },
      source: "fallback",
      error: error instanceof Error ? error.message : "API tidak dapat dihubungi.",
      failure: status === 404 ? "not_found" : "unavailable",
      status,
    };
  }
}

export async function getItem<T>(
  path: string,
  fallback?: T,
): Promise<ApiResult<T | null>> {
  try {
    const payload = await request<{ data: T }>(path);
    return { data: payload.data, source: "api" };
  } catch (error) {
    const status = error instanceof ApiError ? error.status : undefined;
    return {
      data: status === 404 ? null : (fallback ?? null),
      source: "fallback",
      error: error instanceof Error ? error.message : "API tidak dapat dihubungi.",
      failure: status === 404 ? "not_found" : "unavailable",
      status,
    };
  }
}

export const publicApi = {
  home: () => getItem<SitePayload>(apiPaths.home),
  settings: () => getItem<SiteSettings>(apiPaths.site),
  profile: () => getItem<ProfileSection[]>(apiPaths.profile),
  officials: (fallback: Official[] = []) =>
    getCollection<Official>(
      apiPaths.officials,
      BUNDLED_FALLBACKS_ENABLED ? fallback : [],
    ),
  services: (
    fallback: Service[] = [],
    query?: Record<string, string | number | undefined>,
  ) =>
    getCollection<Service>(
      apiPaths.services,
      BUNDLED_FALLBACKS_ENABLED ? fallback : [],
      query,
    ),
  service: (slug: string, fallback?: Service) =>
    getItem<Service>(
      `${apiPaths.services}/${encodeURIComponent(slug)}`,
      BUNDLED_FALLBACKS_ENABLED ? fallback : undefined,
    ),
  institutions: () => getCollection<Institution>(apiPaths.institutions),
  institution: (slug: string) =>
    getItem<Institution>(
      `${apiPaths.institutions}/${encodeURIComponent(slug)}`,
    ),
  news: (query?: Record<string, string | number | undefined>) =>
    getCollection<NewsArticle>(apiPaths.news, [], query),
  article: (slug: string) =>
    getItem<NewsArticle>(`${apiPaths.news}/${encodeURIComponent(slug)}`),
  umkms: (query?: Record<string, string | number | undefined>) =>
    getCollection<Umkm>(apiPaths.umkms, [], query),
  umkm: (slug: string) =>
    getItem<Umkm>(`${apiPaths.umkms}/${encodeURIComponent(slug)}`),
  projects: () => getCollection<Project>(apiPaths.projects),
  documents: () => getCollection<PublicDocument>(apiPaths.documents),
  budgetSummary: (year?: number) =>
    getItem<BudgetSummary>(
      `${apiPaths.budgets}${year ? `?year=${year}` : ""}`,
    ),
};

export function publicDocumentDownloadUrl(slug: string) {
  return `${PUBLIC_API_URL}${apiPaths.documents}/${encodeURIComponent(slug)}/download`;
}
