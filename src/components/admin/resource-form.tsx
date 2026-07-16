"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icon";
import { AdminMediaPicker } from "@/components/admin/media-picker";
import type { AdminField, AdminResource } from "@/lib/admin-config";

type DataRecord = Record<string, unknown>;

function endpoint(resource: AdminResource) {
  return resource.endpoint
    ? `/api/admin/${resource.endpoint}`
    : `/api/admin/content/${resource.key}`;
}

function stringValue(value: unknown, type?: AdminField["type"]) {
  if (value === null || value === undefined) return "";
  if (type === "json") return JSON.stringify(value, null, 2);
  if (type === "datetime-local" && typeof value === "string") {
    return value.slice(0, 16);
  }
  return String(value);
}

function Field({
  field,
  value,
  error,
  onChange,
  role,
  restrictedValues,
}: {
  field: AdminField;
  value: unknown;
  error?: string;
  onChange: (value: unknown) => void;
  role?: string;
  restrictedValues?: Array<string | boolean>;
}) {
  const id = `field-${field.name}`;
  const className = field.full ? "form-field span-2" : "form-field";

  if (field.type === "checkbox") {
    return (
      <label className={className} htmlFor={id}>
        <span>{field.label}</span>
        <span style={{ display: "flex", alignItems: "center", gap: ".6rem" }}>
          <input
            checked={Boolean(value)}
            disabled={
              role !== "super_admin" &&
              restrictedValues?.includes(true)
            }
            id={id}
            onChange={(event) => onChange(event.target.checked)}
            type="checkbox"
          />
          <span className="field-help">{field.help || "Aktifkan pilihan ini."}</span>
        </span>
        {error ? <span className="field-error">{error}</span> : null}
      </label>
    );
  }

  if (field.type === "select") {
    return (
      <div className={className}>
        <label htmlFor={id}>{field.label}</label>
        <select
          className="select-field"
          id={id}
          onChange={(event) => onChange(event.target.value)}
          required={field.required}
          value={stringValue(value)}
        >
          <option value="">Pilih…</option>
          {field.options?.map((option) => (
            <option
              disabled={
                role !== "super_admin" &&
                restrictedValues?.includes(option.value)
              }
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
        {field.help ? <p className="field-help">{field.help}</p> : null}
        {error ? <p className="field-error">{error}</p> : null}
      </div>
    );
  }

  if (field.type === "media") {
    return (
      <AdminMediaPicker
        error={error}
        help={field.help}
        id={id}
        kind={field.mediaKind}
        label={field.label}
        onChange={onChange}
        value={value}
      />
    );
  }

  if (field.type === "textarea" || field.type === "json") {
    return (
      <div className={className}>
        <label htmlFor={id}>{field.label}</label>
        <textarea
          className="textarea-field"
          id={id}
          onChange={(event) => onChange(event.target.value)}
          required={field.required}
          rows={field.type === "json" ? 8 : 6}
          value={stringValue(value, field.type)}
        />
        {field.help ? <p className="field-help">{field.help}</p> : null}
        {error ? <p className="field-error">{error}</p> : null}
      </div>
    );
  }

  if (field.type === "file") {
    return (
      <div className={className}>
        <label htmlFor={id}>{field.label}</label>
        <input
          className="field"
          id={id}
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
          required={field.required}
          type="file"
        />
        {field.help ? <p className="field-help">{field.help}</p> : null}
        {error ? <p className="field-error">{error}</p> : null}
      </div>
    );
  }

  return (
    <div className={className}>
      <label htmlFor={id}>{field.label}</label>
      <input
        className="field"
        id={id}
        onChange={(event) => onChange(event.target.value)}
        required={field.required}
        type={field.type || "text"}
        value={stringValue(value, field.type)}
      />
      {field.help ? <p className="field-help">{field.help}</p> : null}
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}

export function AdminResourceForm({
  resource,
  recordId,
  role,
}: {
  resource: AdminResource;
  recordId?: string;
  role?: string;
}) {
  const router = useRouter();
  const editing = Boolean(recordId);
  const [values, setValues] = useState<DataRecord>(() =>
    Object.fromEntries(
      resource.fields
        .filter((field) => field.defaultValue !== undefined)
        .map((field) => [field.name, field.defaultValue]),
    ),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!recordId) return;
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const response = await fetch(`${endpoint(resource)}/${recordId}`, {
          cache: "no-store",
        });
        const payload = (await response.json()) as {
          data?: DataRecord;
          message?: string;
        };
        if (!response.ok) throw new Error(payload.message || "Data gagal dimuat.");
        if (!cancelled) setValues(payload.data ?? {});
      } catch (reason) {
        if (!cancelled) {
          setMessage(
            reason instanceof Error ? reason.message : "Data gagal dimuat.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [recordId, resource]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setErrors({});
    setMessage("");

    try {
      const visibleFields = resource.fields.filter(
        (field) => !field.createOnly || !editing,
      );
      let body: BodyInit;
      let headers: HeadersInit | undefined;

      if (resource.upload && !editing) {
        const formData = new FormData();
        visibleFields.forEach((field) => {
          const value = values[field.name];
          if (value instanceof File) formData.set(field.name, value);
          else if (value !== undefined && value !== null) {
            formData.set(field.name, String(value));
          }
        });
        body = formData;
      } else {
        const payload: DataRecord = {};
        visibleFields.forEach((field) => {
          let value = values[field.name];
          if (value === "" && !field.required) value = null;
          if (field.type === "number" && value !== null && value !== "") {
            value = Number(value);
          }
          if (field.type === "json" && typeof value === "string" && value.trim()) {
            value = JSON.parse(value);
          }
          if (field.type === "checkbox") value = Boolean(value);
          if (value !== undefined) payload[field.name] = value;
        });
        body = JSON.stringify(payload);
        headers = { "Content-Type": "application/json" };
      }

      const url = editing
        ? `${endpoint(resource)}/${recordId}`
        : endpoint(resource);
      const response = await fetch(url, {
        method: editing ? "PATCH" : "POST",
        headers,
        body,
      });
      const payload = (await response.json()) as {
        message?: string;
        errors?: Record<string, string[]>;
      };
      if (!response.ok) {
        if (payload.errors) {
          setErrors(
            Object.fromEntries(
              Object.entries(payload.errors).map(([key, messages]) => [
                key,
                messages[0],
              ]),
            ),
          );
        }
        throw new Error(payload.message || "Data gagal disimpan.");
      }
      router.replace(`/admin/${resource.key}`);
      router.refresh();
    } catch (reason) {
      setMessage(
        reason instanceof SyntaxError
          ? "Data JSON tidak valid. Periksa tanda kurung dan koma."
          : reason instanceof Error
            ? reason.message
            : "Data gagal disimpan.",
      );
    } finally {
      setSaving(false);
    }
  }

  const fields = resource.fields.filter(
    (field) => !field.createOnly || !editing,
  );
  const publicMediaIsReadOnly =
    editing &&
    resource.key === "media" &&
    role !== "super_admin" &&
    values.visibility === "public";

  return (
    <>
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">{resource.group}</p>
          <h1 className="title-lg">
            {editing ? "Edit" : "Tambah"} {resource.singular}
          </h1>
          <p className="lead">
            Simpan sebagai draf sampai isi dan sumber datanya telah diperiksa.
          </p>
        </div>
        <Link className="button button-secondary" href={`/admin/${resource.key}`}>
          Kembali
        </Link>
      </div>
      {message ? (
        <div className="toast error" role="alert" style={{ marginBottom: "1rem" }}>
          {message}
        </div>
      ) : null}
      {publicMediaIsReadOnly ? (
        <div className="admin-card" style={{ padding: "1.5rem" }}>
          <h2 className="title-sm">Media publik dilindungi</h2>
          <p className="lead" style={{ marginBottom: 0 }}>
            Hanya super administrator yang dapat mengubah metadata, visibilitas,
            atau berkas media yang sudah publik.
          </p>
        </div>
      ) : (
        <form className="admin-card" onSubmit={submit}>
        <div className="form-grid" style={{ padding: "1.5rem" }}>
          {loading ? (
            <p className="span-2">Memuat data…</p>
          ) : (
            fields.map((field) => (
              <Field
                error={errors[field.name]}
                field={field}
                key={field.name}
                onChange={(value) =>
                  setValues((current) => ({ ...current, [field.name]: value }))
                }
                role={role}
                restrictedValues={
                  resource.superAdminTransition?.field === field.name
                    ? resource.superAdminTransition.values
                    : undefined
                }
                value={values[field.name]}
              />
            ))
          )}
        </div>
        <div
          className="admin-toolbar"
          style={{ borderTop: "1px solid var(--line)", borderBottom: 0 }}
        >
          <p className="field-help">
            Bidang wajib harus diisi. Pesan validasi backend akan tampil pada
            bidang terkait.
          </p>
          <button
            className="button button-primary"
            disabled={loading || saving}
            type="submit"
          >
            <Icon name="check" size={18} />
            {saving ? "Menyimpan…" : "Simpan"}
          </button>
        </div>
        </form>
      )}
    </>
  );
}
