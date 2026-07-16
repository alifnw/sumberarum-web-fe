import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { NextRequest } from "next/server.js";
import {
  adminProxyTargetPath,
  validAdminProxyPath,
} from "../src/lib/admin-proxy-path.ts";
import {
  adminCookieAttributes,
  adminCookieName,
} from "../src/lib/auth.ts";
import { isTrustedMutation } from "../src/lib/request-security.ts";

function mutation(headers = {}) {
  return new NextRequest("https://desa.example.test/api/admin/session", {
    method: "POST",
    headers: {
      host: "desa.example.test",
      ...headers,
    },
  });
}

assert.equal(
  isTrustedMutation(
    mutation({
      origin: "https://desa.example.test",
      "sec-fetch-site": "same-origin",
    }),
  ),
  true,
);
assert.equal(isTrustedMutation(mutation()), false);
assert.equal(
  isTrustedMutation(
    mutation({
      origin: "https://attacker.example",
      "sec-fetch-site": "cross-site",
    }),
  ),
  false,
);
assert.equal(
  isTrustedMutation(
    mutation({
      origin: "https://desa.example.test",
      "sec-fetch-site": "cross-site",
    }),
  ),
  false,
);

const contentKeys = new Set(["officials", "services"]);
const contentExists = (key) => contentKeys.has(key);

assert.equal(validAdminProxyPath(["content", "officials"], contentExists), true);
assert.equal(
  validAdminProxyPath(["content", "officials", "42"], contentExists),
  true,
);
assert.equal(validAdminProxyPath(["media", "42"], contentExists), true);
assert.equal(validAdminProxyPath(["roles"], contentExists), true);
assert.equal(validAdminProxyPath(["audit-logs", "1"], contentExists), false);
assert.equal(validAdminProxyPath(["content", "unknown"], contentExists), false);
assert.equal(
  validAdminProxyPath(["content", "officials", "../users"], contentExists),
  false,
);
assert.equal(validAdminProxyPath(["media", "not-a-number"], contentExists), false);
assert.equal(validAdminProxyPath(["unknown"], contentExists), false);
assert.equal(
  adminProxyTargetPath(["content", "officials", "42"]),
  "/api/v1/admin/content/officials/42",
);
assert.equal(adminProxyTargetPath(["media", "42"]), "/api/v1/admin/media/42");

assert.equal(adminCookieName(true), "__Host-sumberarum_admin");
assert.equal(adminCookieName(false), "sumberarum_admin");
assert.deepEqual(adminCookieAttributes(true), {
  httpOnly: true,
  sameSite: "lax",
  secure: true,
  path: "/",
});
assert.deepEqual(adminCookieAttributes(false), {
  httpOnly: true,
  sameSite: "lax",
  secure: false,
  path: "/",
});

const bundledContent = readFileSync(
  new URL("../src/lib/content.ts", import.meta.url),
  "utf8",
);
assert.doesNotMatch(
  bundledContent,
  /fallbackOfficials|parent_id\s*:|position\s*:/,
  "Public fallback content must not bundle an aparatur roster.",
);

const publicApiSource = readFileSync(
  new URL("../src/lib/api.ts", import.meta.url),
  "utf8",
);
assert.match(
  publicApiSource,
  /process\.env\.NODE_ENV !== "production"/,
  "Bundled content fallbacks must be disabled in production.",
);

console.log("Frontend security invariants passed.");
