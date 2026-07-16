import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icon";
import { Brand } from "@/components/public-shell";
import {
  adminGroups,
  adminResources,
} from "@/lib/admin-config";
import type { AdminUser } from "@/lib/types";
import { AdminLogoutButton } from "@/components/admin/logout-button";

export function AdminShell({
  user,
  children,
}: {
  user: AdminUser;
  children: ReactNode;
}) {
  const role = user.role?.name;
  return (
    <div className="admin-layout">
      <a className="skip-link" href="#konten-administrasi">
        Lewati ke konten administrasi
      </a>
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Brand inverse />
        </div>
        <nav aria-label="Navigasi administrasi">
          <Link className="admin-nav-link" href="/admin">
            <Icon name="dashboard" size={18} /> Dasbor
          </Link>
          {adminGroups.map((group) => {
            const items = adminResources.filter(
              (resource) =>
                resource.group === group &&
                (!resource.superAdminOnly || role === "super_admin"),
            );
            if (!items.length) return null;
            return (
              <div className="admin-nav-group" key={group}>
                <p className="admin-nav-label">{group}</p>
                {items.map((resource) => (
                  <Link
                    className="admin-nav-link"
                    href={`/admin/${resource.key}`}
                    key={resource.key}
                  >
                    <Icon name={resource.icon} size={17} />
                    {resource.label}
                  </Link>
                ))}
              </div>
            );
          })}
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <strong>{user.name}</strong>
            <p className="field-help" style={{ margin: ".15rem 0 0" }}>
              {user.role?.label || user.role?.name || "Pengelola konten"}
            </p>
          </div>
          <div className="button-row" style={{ margin: 0 }}>
            <Link className="button button-secondary" href="/" target="_blank">
              Lihat situs <Icon name="external" size={17} />
            </Link>
            <AdminLogoutButton />
          </div>
        </header>
        <main
          className="admin-content"
          id="konten-administrasi"
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
