"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icon";

export function AdminLoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
          device_name: "sumberarum-next-admin",
        }),
      });
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(
          payload.message ||
            "Email atau kata sandi tidak dapat diverifikasi.",
        );
      }
      router.replace("/admin");
      router.refresh();
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Login gagal. Coba kembali.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="login-form" onSubmit={submit}>
      <div>
        <p className="eyebrow">CMS Desa</p>
        <h1 className="title-lg">Masuk ke ruang pengelolaan</h1>
        <p className="lead">
          Gunakan akun yang diberikan administrator. Token sesi disimpan dalam
          cookie HttpOnly dan tidak tersedia bagi JavaScript browser.
        </p>
      </div>
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          autoComplete="username"
          autoFocus
          className="field"
          id="email"
          name="email"
          required
          type="email"
        />
      </div>
      <div className="form-field">
        <label htmlFor="password">Kata sandi</label>
        <input
          autoComplete="current-password"
          className="field"
          id="password"
          name="password"
          required
          type="password"
        />
      </div>
      {error ? (
        <div className="toast error" role="alert">
          {error}
        </div>
      ) : null}
      <button
        className="button button-primary"
        disabled={loading}
        type="submit"
      >
        {loading ? "Memverifikasi…" : "Masuk"}
        <Icon name="arrow" size={18} />
      </button>
    </form>
  );
}
