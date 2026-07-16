import "server-only";

export function backendUrl() {
  const configured =
    process.env.BACKEND_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://127.0.0.1:8000";
  const url = new URL(configured);

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("BACKEND_URL must use HTTP or HTTPS.");
  }
  if (url.username || url.password) {
    throw new Error("BACKEND_URL must not contain embedded credentials.");
  }

  return url.toString().replace(/\/$/, "");
}
