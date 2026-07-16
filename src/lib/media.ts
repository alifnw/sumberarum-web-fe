import type { Media, SiteSettings } from "@/lib/types";

export const fallbackBrandLogo: Media = {
  url: "/assets/logo-kabupaten-blitar.png",
  alt_text: "Lambang Kabupaten Blitar",
};

export const fallbackVillagePhoto: Media = {
  alt_text: "Dokumentasi Desa Sumberarum belum tersedia",
};

export const fallbackOfficialsGroupPhoto: Media = {
  alt_text: "Foto bersama perangkat Desa Sumberarum belum tersedia",
};

function allowedImageUrl(value: string) {
  if (value.startsWith("/") && !value.startsWith("//")) return value;

  try {
    const apiOrigin = new URL(
      process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000",
    ).origin;
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) &&
      url.origin === apiOrigin
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function mediaValue(value: unknown): Media | null {
  if (typeof value === "string") {
    const url = allowedImageUrl(value);
    return url ? { url } : null;
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;

  const candidate = value as Record<string, unknown>;
  const url =
    typeof candidate.url === "string" ? allowedImageUrl(candidate.url) : null;
  if (!url) return null;

  return {
    id: typeof candidate.id === "number" ? candidate.id : undefined,
    url,
    alt_text:
      typeof candidate.alt_text === "string" ? candidate.alt_text : null,
    caption: typeof candidate.caption === "string" ? candidate.caption : null,
    name: typeof candidate.name === "string" ? candidate.name : null,
  };
}

export function mediaFromSettings(
  settings: SiteSettings | null,
  keys: string[],
): Media | null {
  const assetMap =
    settings?.assets &&
    typeof settings.assets === "object" &&
    !Array.isArray(settings.assets)
      ? (settings.assets as Record<string, unknown>)
      : null;

  for (const key of keys) {
    const media = mediaValue(settings?.[key]) ?? mediaValue(assetMap?.[key]);
    if (media) return media;
  }
  return null;
}

/**
 * Returns published site assets in the order provided by the API. This keeps
 * the homepage gallery editable: administrators can add `home.hero.*` assets
 * without a frontend release.
 */
export function mediaCollectionFromSettings(
  settings: SiteSettings | null,
  keyMatches: (key: string) => boolean,
): Array<{ key: string; media: Media }> {
  const assetMap =
    settings?.assets &&
    typeof settings.assets === "object" &&
    !Array.isArray(settings.assets)
      ? (settings.assets as Record<string, unknown>)
      : null;

  if (!assetMap) return [];

  return Object.entries(assetMap).flatMap(([key, value]) => {
    if (!keyMatches(key)) return [];
    const media = mediaValue(value);
    return media ? [{ key, media }] : [];
  });
}

export function firstMedia(
  ...values: Array<Media | null | undefined>
): Media | null {
  return values.find((media) => Boolean(media?.url)) ?? null;
}
