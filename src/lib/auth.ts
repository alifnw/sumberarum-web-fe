export function adminCookieName(
  production = process.env.NODE_ENV === "production",
) {
  return production ? "__Host-sumberarum_admin" : "sumberarum_admin";
}

export function adminCookieAttributes(
  production = process.env.NODE_ENV === "production",
) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: production,
    path: "/",
  };
}

export const ADMIN_COOKIE = adminCookieName();
