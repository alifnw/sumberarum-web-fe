"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { publicNavigation } from "@/lib/navigation";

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
        {publicNavigation.map((item) => (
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
        ))}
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
