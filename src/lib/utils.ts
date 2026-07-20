export function formatDate(value?: string | null) {
  if (!value) return "Tanggal belum diterbitkan";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function formatCurrency(value?: string | number | null) {
  if (value === null || value === undefined || value === "") {
    return "Belum tersedia";
  }

  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return "Belum tersedia";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: Number.isInteger(number) ? 0 : 2,
  }).format(number);
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function truncate(value: unknown, length = 90) {
  if (value === null || value === undefined) return "—";
  const normalized =
    typeof value === "object" ? JSON.stringify(value) : String(value);
  return normalized.length > length
    ? `${normalized.slice(0, length)}…`
    : normalized;
}

export function sortByOrder<T extends { sort_order?: number | null }>(items: T[]) {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => (a.item.sort_order ?? a.index) - (b.item.sort_order ?? b.index))
    .map(({ item }) => item);
}

export function safeHref(value?: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}
