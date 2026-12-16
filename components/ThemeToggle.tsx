"use client";

import type { Locale } from "@/i18n/config";

export function ThemeToggle({ locale }: { locale: Locale }) {
  // The layout sets data-theme before paint. Both the theme and the visible
  // button label follow that same attribute, including on the initial render.
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      window.localStorage.setItem("cekask-theme", next);
    } catch {
      // The toggle still works for this page view when storage is disabled.
    }
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = next === "dark" ? "#121b1b" : "#fbfbf9";
    });
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle}>
      <span data-switch-to="light">
        <span className="visually-hidden">{locale === "de" ? "Helles Design einschalten" : "Switch to light mode"}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      </span>
      <span data-switch-to="dark">
        <span className="visually-hidden">{locale === "de" ? "Dunkles Design einschalten" : "Switch to dark mode"}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.6 8.6 0 1 0 12 12Z" />
        </svg>
      </span>
    </button>
  );
}
