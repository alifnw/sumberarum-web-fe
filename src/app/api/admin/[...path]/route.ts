import { NextRequest, NextResponse } from "next/server";
import { backendUrl } from "@/lib/backend-url.server";
import { ADMIN_COOKIE } from "@/lib/auth";
import { adminResourceMap } from "@/lib/admin-config";
import {
  adminProxyTargetPath,
  validAdminProxyPath,
} from "@/lib/admin-proxy-path";
import { isTrustedMutation } from "@/lib/request-security";

async function proxy(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!token) {
    return NextResponse.json({ message: "Sesi tidak ditemukan." }, { status: 401 });
  }

  const { path } = await context.params;
  if (
    !validAdminProxyPath(path, (key) => {
      const resource = adminResourceMap.get(key);
      return Boolean(resource && !resource.endpoint);
    })
  ) {
    return NextResponse.json({ message: "Jalur administrasi tidak diizinkan." }, { status: 404 });
  }
  if (!isTrustedMutation(request)) {
    return NextResponse.json({ message: "Permintaan lintas situs ditolak." }, { status: 403 });
  }
  const url = new URL(`${backendUrl()}${adminProxyTargetPath(path)}`);
  request.nextUrl.searchParams.forEach((value, key) => {
    url.searchParams.append(key, value);
  });

  const headers = new Headers({
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
  });
  let body: BodyInit | undefined;
  if (!["GET", "HEAD"].includes(request.method)) {
    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("multipart/form-data")) {
      body = await request.formData();
    } else {
      body = await request.text();
      if (contentType) headers.set("Content-Type", contentType);
    }
  }

  try {
    const response = await fetch(url, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });
    const responseBody = await response.arrayBuffer();
    return new NextResponse(responseBody, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Backend administrasi tidak dapat dihubungi." },
      { status: 502 },
    );
  }
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
export const PUT = proxy;
export const DELETE = proxy;
