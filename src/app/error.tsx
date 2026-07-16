"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="section">
      <div className="shell error-state">
        <h1 className="title-lg">Halaman belum dapat ditampilkan</h1>
        <p>
          Terjadi gangguan saat memuat data. Tidak ada perubahan yang dilakukan
          terhadap data Anda.
        </p>
        <button
          className="button button-primary"
          onClick={reset}
          style={{ marginTop: "1.2rem" }}
          type="button"
        >
          Coba kembali
        </button>
      </div>
    </main>
  );
}
