import { NextRequest, NextResponse } from "next/server";
import { backendUrl } from "@/lib/backend-url.server";
import {
  ADMIN_COOKIE,
  adminCookieAttributes,
} from "@/lib/auth";
import { isTrustedMutation } from "@/lib/request-security";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!token) {
    return NextResponse.json({ message: "Sesi tidak ditemukan." }, { status: 401 });
  }

  try {
    const response = await fetch(`${backendUrl()}/api/v1/auth/me`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
    const body = await response.text();
    return new NextResponse(body, {
      status: response.status,
      headers: { "Content-Type": response.headers.get("content-type") ?? "application/json" },
    });
  } catch {
    return NextResponse.json(
      { message: "Backend autentikasi tidak dapat dihubungi." },
      { status: 502 },
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isTrustedMutation(request)) {
    return NextResponse.json({ message: "Permintaan lintas situs ditolak." }, { status: 403 });
  }
  try {
    const credentials = await request.json();
    const response = await fetch(`${backendUrl()}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
      cache: "no-store",
    });
    const payload = (await response.json()) as {
      access_token?: string;
      user?: unknown;
      message?: string;
      errors?: unknown;
    };
    if (!response.ok || !payload.access_token) {
      return NextResponse.json(payload, { status: response.status });
    }

    const result = NextResponse.json({ user: payload.user });
    result.cookies.set({
      ...adminCookieAttributes(),
      name: ADMIN_COOKIE,
      value: payload.access_token,
      maxAge: 60 * 60 * 8,
    });
    return result;
  } catch {
    return NextResponse.json(
      { message: "Backend autentikasi tidak dapat dihubungi." },
      { status: 502 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!isTrustedMutation(request)) {
    return NextResponse.json({ message: "Permintaan lintas situs ditolak." }, { status: 403 });
  }
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (token) {
    try {
      await fetch(`${backendUrl()}/api/v1/auth/logout`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });
    } catch {
      // The local cookie is still cleared when the backend is unavailable.
    }
  }

  const response = NextResponse.json({ message: "Sesi berakhir." });
  response.cookies.set({
    ...adminCookieAttributes(),
    name: ADMIN_COOKIE,
    value: "",
    maxAge: 0,
  });
  return response;
}
