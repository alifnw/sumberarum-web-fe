"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icon";

export function AdminLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    try {
      await fetch("/api/admin/session", { method: "DELETE" });
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  }

  return (
    <button
      className="button button-secondary"
      disabled={loading}
      onClick={logout}
      type="button"
    >
      <Icon name="logout" size={17} />
      {loading ? "Keluar…" : "Keluar"}
    </button>
  );
}
