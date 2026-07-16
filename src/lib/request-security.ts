import type { NextRequest } from "next/server";

function firstForwardedValue(value: string | null) {
  return value
    ?.split(",", 1)[0]
    ?.trim();
}

function trustedRequestOrigin(request: NextRequest) {
  const host =
    firstForwardedValue(request.headers.get("host")) ||
    firstForwardedValue(request.headers.get("x-forwarded-host"));
  const protocol =
    firstForwardedValue(request.headers.get("x-forwarded-proto")) ||
    request.nextUrl.protocol.replace(/:$/, "");

  if (!host || !["http", "https"].includes(protocol)) return null;

  try {
    return new URL(`${protocol}://${host}`).origin;
  } catch {
    return null;
  }
}

export function isTrustedMutation(request: NextRequest) {
  if (["GET", "HEAD", "OPTIONS"].includes(request.method)) return true;

  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  const trustedOrigin = trustedRequestOrigin(request);

  if (!origin || !trustedOrigin) return false;

  try {
    return (
      new URL(origin).origin === trustedOrigin &&
      (fetchSite === null || fetchSite === "same-origin")
    );
  } catch {
    return false;
  }
}
