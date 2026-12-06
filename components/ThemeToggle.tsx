"use client";

import { useEffect, useState } from "react";

export function ThemeToggle({ locale }: { locale: "en" | "de" }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const dark = theme === "dark";
  const label = locale === "de"
    ? (dark ? "Helles Design einschalten" : "Dunkles Design einschalten")
    : (dark ? "Switch to light mode" : "Switch to dark mode");

  useEffect(() => {
    const saved = document.documentElement.dataset.theme;
    const nextTheme = saved === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  function toggle() {
    const nextTheme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try { window.localStorage.setItem("cekask-theme", nextTheme); } catch { /* The theme still works for this page view. */ }
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) themeColor.content = nextTheme === "dark" ? "#171d20" : "#f2f3f1";
    setTheme(nextTheme);
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label={label} title={label}>
      {dark ? (
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.6 8.6 0 1 0 12 12Z" /></svg>
      )}
    </button>
  );
}
