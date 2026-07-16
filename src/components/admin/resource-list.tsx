"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/icon";
import type { AdminResource } from "@/lib/admin-config";
import { truncate } from "@/lib/utils";

type RecordValue = Record<string, unknown> & { id: number | string };

function endpoint(resource: AdminResource) {
  return resource.endpoint
    ? `/api/admin/${resource.endpoint}`
    : `/api/admin/content/${resource.key}`;
}

function nested(record: RecordValue, path: string): unknown {
  return path.split(".").reduce<unknown>((value, key) => {
    if (!value || typeof value !== "object") return undefined;
    return (value as Record<string, unknown>)[key];
  }, record);
}

export function AdminResourceList({
  resource,
  role,
}: {
  resource: AdminResource;
  role?: string;
}) {
  const [records, setRecords] = useState<RecordValue[]>([]);
  const [meta, setMeta] = useState<{ current_page?: number; last_page?: number }>({});
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({
        page: String(page),
        per_page: "20",
      });
      if (search) params.set("search", search);
      const response = await fetch(`${endpoint(resource)}?${params}`, {
        cache: "no-store",
      });
      const payload = (await response.json()) as {
        data?: RecordValue[];
        meta?: { current_page?: number; last_page?: number };
        message?: string;
      };
      if (!response.ok) throw new Error(payload.message || "Data gagal dimuat.");
      setRecords(payload.data ?? []);
      setMeta(payload.meta ?? {});
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Data gagal dimuat.",
      );
    } finally {
      setLoading(false);
    }
  }, [page, resource, search]);

  useEffect(() => {
    // The initial fetch is the external synchronization owned by this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    void load();
  }

  async function remove(record: RecordValue) {
    const label = String(record[resource.titleField] ?? record.id);
    if (
      !window.confirm(
        `Hapus "${label}"? Tindakan ini memerlukan konfirmasi eksplisit dan mungkin tidak dapat dibatalkan.`,
      )
    ) {
      return;
    }
    setNotice("");
    setError("");
    try {
      const response = await fetch(
        `${endpoint(resource)}/${record.id}?confirm=true`,
        { method: "DELETE" },
      );
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(payload.message || "Gagal menghapus.");
      setNotice(payload.message || "Data berhasil dihapus.");
      await load();
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Gagal menghapus data.",
      );
    }
  }

  const canCreate = !resource.readOnly && resource.key !== "contact-messages";
  const canDelete = role === "super_admin";
  const canEdit = !resource.readOnly;

  return (
    <>
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">{resource.group}</p>
          <h1 className="title-lg">{resource.label}</h1>
          <p className="lead">{resource.description}</p>
        </div>
        {canCreate ? (
          <Link className="button button-primary" href={`/admin/${resource.key}/baru`}>
            <Icon name="plus" size={18} /> Tambah {resource.singular}
          </Link>
        ) : null}
      </div>
      {notice ? (
        <div className="toast" role="status" style={{ marginBottom: "1rem" }}>
          {notice}
        </div>
      ) : null}
      {error ? (
        <div className="toast error" role="alert" style={{ marginBottom: "1rem" }}>
          {error}
        </div>
      ) : null}
      <div className="admin-card">
        <div className="admin-toolbar">
          <form className="filter-bar" onSubmit={submitSearch} style={{ margin: 0 }}>
            <input
              aria-label={`Cari ${resource.label}`}
              className="search-field"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari data…"
              type="search"
              value={search}
            />
            <button className="button button-secondary" type="submit">
              <Icon name="search" size={17} /> Cari
            </button>
          </form>
          <button className="button button-secondary" onClick={load} type="button">
            Muat ulang
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                {resource.columns.map((column) => (
                  <th key={column.key} scope="col">
                    {column.label}
                  </th>
                ))}
                <th scope="col">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={resource.columns.length + 1}>Memuat data…</td>
                </tr>
              ) : records.length ? (
                records.map((record) => {
                  const publicMediaIsReadOnly =
                    resource.key === "media" &&
                    role !== "super_admin" &&
                    record.visibility === "public";

                  return (
                    <tr key={record.id}>
                      {resource.columns.map((column) => (
                        <td key={column.key}>
                          {truncate(nested(record, column.key))}
                        </td>
                      ))}
                      <td>
                        <div className="table-actions">
                          {canEdit && !publicMediaIsReadOnly ? (
                            <Link
                              aria-label={`Edit ${record[resource.titleField] ?? record.id}`}
                              className="button button-secondary"
                              href={`/admin/${resource.key}/${record.id}`}
                            >
                              <Icon name="edit" size={16} /> Edit
                            </Link>
                          ) : publicMediaIsReadOnly ? (
                            <span className="field-help">
                              Hanya super administrator
                            </span>
                          ) : null}
                          {canDelete && !resource.readOnly ? (
                            <button
                              className="button button-danger"
                              onClick={() => remove(record)}
                              type="button"
                            >
                              <Icon name="trash" size={16} /> Hapus
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={resource.columns.length + 1}>
                    Belum ada data. Gunakan tombol tambah untuk membuat draf
                    pertama.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span>
            Halaman {meta.current_page ?? page} dari {meta.last_page ?? 1}
          </span>
          <div className="button-row" style={{ margin: 0 }}>
            <button
              className="button button-secondary"
              disabled={page <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              type="button"
            >
              Sebelumnya
            </button>
            <button
              className="button button-secondary"
              disabled={page >= (meta.last_page ?? 1)}
              onClick={() =>
                setPage((value) => Math.min(meta.last_page ?? value, value + 1))
              }
              type="button"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
