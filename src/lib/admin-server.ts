import { cookies } from "next/headers";
import { backendUrl } from "@/lib/backend-url.server";
import type { AdminUser } from "@/lib/types";
import { ADMIN_COOKIE } from "@/lib/auth";

export async function getAdminSession(): Promise<AdminUser | null> {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return null;

  try {
    const response = await fetch(`${backendUrl()}/api/v1/auth/me`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as { data: AdminUser } | AdminUser;
    return "data" in payload ? payload.data : payload;
  } catch {
    return null;
  }
}
