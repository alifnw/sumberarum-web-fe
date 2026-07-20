"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { publicNavigation, type NavItem } from "@/lib/navigation";

function NavItemExpandable({
  item,
  pathname,
  onClose,
}: {
  item: NavItem;
  pathname: string;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const active =
    item.href === "/"
      ? pathname === "/"
      : pathname.startsWith(item.href);

  return (
    <div>
      <button
        aria-expanded={expanded}
        className="nav-link nav-expand"
        data-active={active && !expanded}
        onClick={() => setExpanded((v) => !v)}
        type="button"
      >
        {item.label}
        <Icon name="chevron" size={14} />
      </button>
      {expanded && (
        <div className="mobile-subnav">
          {item.children!.map((child) => (
            <Link
              className="nav-link nav-child"
              data-active={
                child.href.startsWith("#")
                  ? pathname === item.href
                  : child.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(child.href)
              }
              href={child.href}
              key={child.href}
              onClick={onClose}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        aria-controls="mobile-navigation"
        aria-expanded={open}
        aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
        className="menu-button"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav
        aria-label="Navigasi seluler"
        className="mobile-panel"
        data-open={open}
        id="mobile-navigation"
      >
        {publicNavigation.map((item) =>
          item.children ? (
            <NavItemExpandable
              item={item}
              key={item.href}
              onClose={() => setOpen(false)}
              pathname={pathname}
            />
          ) : (
            <Link
              className="nav-link"
              data-active={
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href)
              }
              href={item.href}
              key={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ),
        )}
        <Link
          className="button button-primary"
          href="/pengaduan"
          onClick={() => setOpen(false)}
        >
          Hubungi Desa
        </Link>
      </nav>
    </>
  );
}
