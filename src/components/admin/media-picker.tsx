"use client";

import Image from "next/image";
import Link from "next/link";
import { KeyboardEvent, useCallback, useEffect, useMemo, useState } from "react";

type AdminMedia = {
  id: number;
  name?: string | null;
  alt_text?: string | null;
  mime_type?: string | null;
  visibility?: string | null;
  url?: string | null;
};

type MediaMeta = {
  current_page?: number;
  last_page?: number;
  total?: number;
};

function isImage(media: AdminMedia) {
  return media.mime_type?.startsWith("image/") === true;
}

export function AdminMediaPicker({
  id,
  label,
  value,
  help,
  error,
  kind = "image",
  onChange,
}: {
  id: string;
  label: string;
  value: unknown;
  help?: string;
  error?: string;
  kind?: "image" | "any";
  onChange: (value: number | null) => void;
}) {
  const [media, setMedia] = useState<AdminMedia[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<AdminMedia | null>(null);
  const [meta, setMeta] = useState<MediaMeta>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [refreshVersion, setRefreshVersion] = useState(0);
  const selectedId =
    typeof value === "number"
      ? value
      : typeof value === "string" && value
        ? Number(value)
        : null;

  const loadMedia = useCallback(
    async (signal: AbortSignal) => {
      void refreshVersion;
      setLoading(true);
      setLoadError("");

      try {
        const params = new URLSearchParams({
          page: String(page),
          per_page: "50",
        });
        if (kind === "image") params.set("kind", "image");
        if (search) params.set("search", search);

        const response = await fetch(`/api/admin/media?${params}`, {
          cache: "no-store",
          signal,
        });
        const payload = (await response.json()) as {
          data?: AdminMedia[];
          meta?: MediaMeta;
          message?: string;
        };
        if (!response.ok) {
          throw new Error(payload.message || "Daftar media gagal dimuat.");
        }

        const records = (payload.data ?? []).filter(
          (item) => kind === "any" || isImage(item),
        );
        setMedia(records);
        setMeta(payload.meta ?? {});

        const selectedFromPage = records.find(
          (item) => item.id === selectedId,
        );
        if (selectedFromPage) {
          setSelectedRecord(selectedFromPage);
        } else if (selectedId) {
          const selectedResponse = await fetch(
            `/api/admin/media/${selectedId}`,
            {
              cache: "no-store",
              signal,
            },
          );
          if (selectedResponse.ok) {
            const selectedPayload = (await selectedResponse.json()) as {
              data?: AdminMedia;
            };
            const selected = selectedPayload.data ?? null;
            setSelectedRecord(
              selected && (kind === "any" || isImage(selected))
                ? selected
                : null,
            );
          } else {
            setSelectedRecord(null);
          }
        } else {
          setSelectedRecord(null);
        }
      } catch (reason) {
        if (signal.aborted) return;
        setLoadError(
          reason instanceof Error
            ? reason.message
            : "Daftar media gagal dimuat.",
        );
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    },
    [kind, page, refreshVersion, search, selectedId],
  );

  useEffect(() => {
    const controller = new AbortController();
    // This effect owns the external API synchronization for the picker.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadMedia(controller.signal);
    return () => controller.abort();
  }, [loadMedia]);

  const displayedMedia = useMemo(() => {
    return selectedRecord &&
      !media.some((item) => item.id === selectedRecord.id)
      ? [selectedRecord, ...media]
      : media;
  }, [media, selectedRecord]);

  function applySearch() {
    setPage(1);
    setSearch(searchInput.trim());
  }

  function handleSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      applySearch();
    }
  }

  return (
    <div className="form-field span-2">
      <label htmlFor={id}>{label}</label>
      <div className="admin-media-search">
        <input
          aria-label={`Cari pilihan ${label}`}
          className="search-field"
          onChange={(event) => setSearchInput(event.target.value)}
          onKeyDown={handleSearchKey}
          placeholder={
            kind === "image"
              ? "Cari nama atau teks alternatif gambar…"
              : "Cari nama atau teks alternatif media…"
          }
          type="search"
          value={searchInput}
        />
        <button
          className="button button-secondary"
          onClick={applySearch}
          type="button"
        >
          Cari
        </button>
        <button
          className="button button-secondary"
          onClick={() => setRefreshVersion((current) => current + 1)}
          type="button"
        >
          Muat ulang
        </button>
      </div>
      <div className="admin-media-picker">
        <select
          className="select-field"
          disabled={loading}
          id={id}
          onChange={(event) => {
            const nextId = event.target.value
              ? Number(event.target.value)
              : null;
            setSelectedRecord(
              nextId
                ? displayedMedia.find((item) => item.id === nextId) ?? null
                : null,
            );
            onChange(nextId);
          }}
          value={selectedId ?? ""}
        >
          <option value="">
            {loading
              ? "Memuat media…"
              : kind === "image"
                ? "Tanpa gambar"
                : "Tanpa media"}
          </option>
          {displayedMedia.map((item) => (
            <option key={item.id} value={item.id}>
              #{item.id} · {item.name || item.alt_text || "Media"} ·{" "}
              {item.visibility || "privat"}
            </option>
          ))}
        </select>
        <Link
          className="button button-secondary"
          href="/admin/media/baru"
          target="_blank"
        >
          Unggah media baru
        </Link>
      </div>
      <div className="admin-media-pagination">
        <span className="field-help">
          {meta.total ?? displayedMedia.length} media
          {kind === "image" ? " gambar" : ""} · Halaman{" "}
          {meta.current_page ?? page} dari {meta.last_page ?? 1}
        </span>
        <div className="button-row" style={{ margin: 0 }}>
          <button
            className="button button-secondary"
            disabled={loading || page <= 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            type="button"
          >
            Sebelumnya
          </button>
          <button
            className="button button-secondary"
            disabled={loading || page >= (meta.last_page ?? 1)}
            onClick={() =>
              setPage((current) =>
                Math.min(meta.last_page ?? current, current + 1),
              )
            }
            type="button"
          >
            Berikutnya
          </button>
        </div>
      </div>
      {selectedRecord ? (
        <div className="admin-media-preview">
          {selectedRecord.url && isImage(selectedRecord) ? (
            <Image
              alt={
                selectedRecord.alt_text || "Pratinjau media yang dipilih"
              }
              height={112}
              src={selectedRecord.url}
              width={168}
            />
          ) : (
            <div className="admin-media-preview-empty">
              Pratinjau gambar tidak tersedia
            </div>
          )}
          <div>
            <strong>
              {selectedRecord.name || `Media #${selectedRecord.id}`}
            </strong>
            <p className="field-help">
              {selectedRecord.alt_text ||
                "Teks alternatif belum tersedia."}
            </p>
            <span className="status-pill">
              {selectedRecord.visibility === "public" ? "Publik" : "Privat"}
            </span>
          </div>
        </div>
      ) : selectedId && !loading ? (
        <p className="field-error">
          Media yang tersimpan tidak tersedia atau bukan gambar yang didukung.
          Pilih media pengganti.
        </p>
      ) : null}
      {help ? <p className="field-help">{help}</p> : null}
      {loadError ? <p className="field-error">{loadError}</p> : null}
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}
