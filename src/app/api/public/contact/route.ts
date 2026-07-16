import { NextRequest, NextResponse } from "next/server";
import { apiPaths } from "@/lib/api";
import { backendUrl } from "@/lib/backend-url.server";
import { isTrustedMutation } from "@/lib/request-security";

const allowedFields = new Set([
  "name",
  "email",
  "phone",
  "category",
  "subject",
  "message",
  "website",
  "consent",
]);

export async function POST(request: NextRequest) {
  if (!isTrustedMutation(request)) {
    return NextResponse.json(
      { message: "Permintaan lintas situs ditolak." },
      { status: 403 },
    );
  }

  try {
    const input = (await request.json()) as Record<string, unknown>;
    const payload = Object.fromEntries(
      Object.entries(input).filter(([key]) => allowedFields.has(key)),
    );
    delete payload.consent;

    const response = await fetch(`${backendUrl()}${apiPaths.complaints}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const body = await response.text();
    return new NextResponse(body, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      {
        message:
          "Kanal pesan belum dapat dihubungi. Silakan gunakan email resmi desa.",
      },
      { status: 502 },
    );
  }
}
