const topLevelPaths = new Set([
  "content",
  "media",
  "contact-messages",
  "roles",
  "users",
  "audit-logs",
]);

export function validAdminProxyPath(
  parts: string[],
  contentResourceExists: (key: string) => boolean,
) {
  if (
    parts.length === 0 ||
    !topLevelPaths.has(parts[0]) ||
    parts.some((part) => !/^[a-z0-9-]+$/.test(part))
  ) {
    return false;
  }

  if (parts[0] === "content") {
    return (
      parts.length >= 2 &&
      parts.length <= 3 &&
      contentResourceExists(parts[1]) &&
      (parts.length === 2 || /^\d+$/.test(parts[2]))
    );
  }

  if (["roles", "audit-logs"].includes(parts[0])) {
    return parts.length === 1;
  }

  return parts.length <= 2 && (parts.length === 1 || /^\d+$/.test(parts[1]));
}

export function adminProxyTargetPath(parts: string[]) {
  if (parts[0] === "content") {
    return `/api/v1/admin/content/${parts.slice(1).join("/")}`;
  }

  return `/api/v1/admin/${parts.join("/")}`;
}
