import Link from "next/link";
import { Icon } from "@/components/icon";
import { adminResources } from "@/lib/admin-config";
import type { AdminUser } from "@/lib/types";

export function AdminDashboard({ user }: { user: AdminUser }) {
  const visible = adminResources.filter(
    (resource) =>
      !resource.superAdminOnly || user.role?.name === "super_admin",
  );
  return (
    <>
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">Dasbor</p>
          <h1 className="title-lg">Selamat datang, {user.name}</h1>
          <p className="lead">
            Kelola konten sebagai draf, periksa sumbernya, lalu terbitkan saat
            data sudah layak dibaca publik.
          </p>
        </div>
      </div>
      <div className="notice" style={{ marginBottom: "1.5rem" }}>
        <strong>Prinsip publikasi</strong>
        <p style={{ margin: 0 }}>
          Jangan unggah dokumen internal, identitas kependudukan, foto tanpa
          persetujuan, atau angka realisasi yang belum memiliki sumber resmi.
        </p>
      </div>
      <div className="grid-3">
        {visible.map((resource) => (
          <Link
            className="card service-card"
            href={`/admin/${resource.key}`}
            key={resource.key}
            style={{ minHeight: 230 }}
          >
            <div className="icon-box">
              <Icon name={resource.icon} />
            </div>
            <h2 className="card-title">{resource.label}</h2>
            <p className="card-copy">{resource.description}</p>
            <span className="text-link">
              Kelola data <Icon name="arrow" size={17} />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
