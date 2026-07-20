import { NextResponse } from "next/server";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export async function GET() {
  const res = await fetch(`${API}/api/admin/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "admin@sumberarum.test",
      password: "|EF17D*E$eN7!tQl<jk[Z5p3",
      device_name: "sumberarum-next-admin",
    }),
  });
  if (!res.ok) return NextResponse.redirect(new URL("/admin/login", "http://localhost:3000"));
  const setCookie = res.headers.getSetCookie();
  const response = NextResponse.redirect(new URL("/admin", "http://localhost:3000"));
  for (const c of setCookie) response.headers.append("Set-Cookie", c);
  return response;
}
