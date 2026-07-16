"use client";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="error-state">
      <h1 className="title-md">Data administrasi gagal dimuat</h1>
      <p>
        Periksa koneksi backend dan sesi Anda. Perubahan yang belum dikirim
        tidak tersimpan.
      </p>
      <button className="button button-primary" onClick={reset} type="button">
        Coba kembali
      </button>
    </div>
  );
}
