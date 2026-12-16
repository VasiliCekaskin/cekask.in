import Link from "next/link";
import { getContent, profile } from "@/content";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteNavigation } from "./SiteNavigation";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ locale }: { locale: Locale }) {
  const { ui } = getContent(locale);
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href={`/${locale}`} className={styles.brand}>
          <svg width="44" height="30" viewBox="0 0 52 34" fill="currentColor" aria-hidden="true">
            <path d="M0 2h7.8l8.8 21.3L25.4 2h7.4L19.6 32H13Z" />
            <path d="M51.6 7.3 47 12a9.3 9.3 0 1 0 0 10.1l4.6 4.5a15.9 15.9 0 0 1-27-1.6l9.9-23a16.2 16.2 0 0 1 17.1 5.3Z" />
          </svg>
          <span>{profile.name}</span>
        </Link>
        <div className={styles.tools}>
          <LanguageSwitcher locale={locale} label={ui.languageSwitcher} />
          <span className={styles.divider} aria-hidden="true" />
          <ThemeToggle locale={locale} />
        </div>
        <SiteNavigation locale={locale} />
      </div>
    </header>
  );
}
