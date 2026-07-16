"use client";

import { FormEvent, useState } from "react";
import { Icon } from "@/components/icon";
import Link from "next/link";

const enabled = process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED === "true";

export function ContactForm() {
  const [state, setState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled) return;

    setState("submitting");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    if (!String(payload.email || "").trim() && !String(payload.phone || "").trim()) {
      setState("error");
      setMessage("Isi email atau nomor telepon agar petugas dapat menindaklanjuti.");
      return;
    }

    try {
      const response = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(body.message || "Pesan gagal dikirim.");
      setState("success");
      setMessage(
        "Pesan telah diterima. Petugas akan menindaklanjuti melalui kontak yang diberikan.",
      );
      event.currentTarget.reset();
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Pesan gagal dikirim. Silakan gunakan email resmi desa.",
      );
    }
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <h2 className="title-md">Sampaikan pesan</h2>
      <p className="card-copy" style={{ margin: ".7rem 0 1.5rem" }}>
        Jangan mencantumkan NIK, nomor KK, data kesehatan, atau mengunggah
        dokumen kependudukan melalui formulir ini.
      </p>
      {!enabled ? (
        <div className="notice" role="status" style={{ marginBottom: "1rem" }}>
          <strong>Formulir belum diaktifkan</strong>
          <p style={{ margin: 0 }}>
            Endpoint penerimaan pesan belum tersedia pada lingkungan lokal.
            Silakan gunakan email resmi yang tercantum di samping.
          </p>
        </div>
      ) : null}
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">Nama</label>
          <input
            autoComplete="name"
            className="field"
            disabled={!enabled}
            id="name"
            name="name"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            autoComplete="email"
            className="field"
            disabled={!enabled}
            id="email"
            name="email"
            type="email"
          />
          <p className="field-help">
            Isi email atau nomor telepon agar petugas dapat menindaklanjuti.
          </p>
        </div>
        <div className="form-field">
          <label htmlFor="phone">Nomor telepon</label>
          <input
            autoComplete="tel"
            className="field"
            disabled={!enabled}
            id="phone"
            name="phone"
            type="tel"
          />
        </div>
        <div className="form-field">
          <label htmlFor="category">Kategori</label>
          <select
            className="select-field"
            disabled={!enabled}
            id="category"
            name="category"
            required
          >
            <option value="">Pilih kategori</option>
            <option value="question">Permintaan informasi</option>
            <option value="complaint">Keluhan layanan</option>
            <option value="aspiration">Aspirasi atau saran</option>
            <option value="general">Lainnya</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="subject">Subjek</label>
          <input
            className="field"
            disabled={!enabled}
            id="subject"
            maxLength={160}
            name="subject"
            required
          />
        </div>
        <div className="form-field span-2">
          <label htmlFor="message">Pesan</label>
          <textarea
            className="textarea-field"
            disabled={!enabled}
            id="message"
            minLength={10}
            name="message"
            required
            rows={7}
          />
        </div>
        <label
          className="span-2"
          style={{ display: "flex", gap: ".7rem", alignItems: "flex-start" }}
        >
          <input disabled={!enabled} name="consent" required type="checkbox" />
          <span className="field-help">
            Saya memahami bahwa pesan ini hanya untuk komunikasi umum dan tidak
            boleh berisi data pribadi sensitif. Saya telah membaca{" "}
            <Link className="text-link" href="/privasi">
              pemberitahuan privasi
            </Link>
            .
          </span>
        </label>
      </div>
      <input
        aria-hidden="true"
        autoComplete="off"
        name="website"
        style={{ display: "none" }}
        tabIndex={-1}
      />
      {message ? (
        <div
          className={`toast${state === "error" ? " error" : ""}`}
          role={state === "error" ? "alert" : "status"}
          style={{ marginTop: "1rem" }}
        >
          {message}
        </div>
      ) : null}
      <button
        className="button button-primary"
        disabled={!enabled || state === "submitting"}
        style={{ marginTop: "1.2rem" }}
        type="submit"
      >
        <Icon name="arrow" size={18} />
        {state === "submitting" ? "Mengirim…" : "Kirim pesan"}
      </button>
    </form>
  );
}
