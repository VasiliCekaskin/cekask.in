"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import styles from "./SiteHeader.module.css";

export function SiteNavigation({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const de = locale === "de";
  const links = [
    ["#project", de ? "Projekt" : "Project"],
    ["#experience", de ? "Erfahrung" : "Experience"],
    ["#approach", de ? "Arbeitsweise" : "How I work"],
    ["#about", de ? "Über mich" : "About"],
    ["/cv", de ? "Lebenslauf" : "CV"],
  ] as const;

  return (
    <nav
      className={styles.nav}
      aria-label={de ? "Hauptnavigation" : "Main navigation"}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        className={styles.menu}
        type="button"
        aria-label={de ? "Menü" : "Menu"}
        aria-controls="navigation-links"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <path d={open ? "M5 5 19 19M5 19 19 5" : "M3 8h18M3 16h18"} />
        </svg>
      </button>
      <div className={styles.links} id="navigation-links">
        {links.map(([path, label]) => (
          <Link key={path} href={`/${locale}${path}`} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
