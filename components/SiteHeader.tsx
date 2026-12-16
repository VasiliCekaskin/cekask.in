import Link from "next/link";
import { getContent, profile } from "@/content";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { mailHref } from "./mailto";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ locale }: { locale: Locale }) {
  const { ui, site, cv } = getContent(locale);
  const mail = mailHref(cv.mailSubject);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href={`/${locale}`} className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">
            VC
          </span>
          <span className={styles.name}>
            {profile.name}
            <span className={styles.role}>{site.role}</span>
          </span>
        </Link>
        <nav className={styles.nav} aria-label={locale === "de" ? "Hauptnavigation" : "Main navigation"}>
          <Link href={`/${locale}#project`}>{locale === "de" ? "Projekt" : "Project"}</Link>
          <Link href={`/${locale}#experience`}>{locale === "de" ? "Erfahrung" : "Experience"}</Link>
          <Link href={`/${locale}#approach`}>{locale === "de" ? "Arbeitsweise" : "How I work"}</Link>
          <Link href={`/${locale}/cv`}>{locale === "de" ? "Lebenslauf" : "CV"}</Link>
        </nav>
        <div className={styles.tools}>
          <ThemeToggle locale={locale} />
          {mail && (
            <a className={styles.mail} href={mail} title={profile.email ?? undefined}>
              <span className={styles.long}>{ui.mailNav.label}</span>
              <span className={styles.short}>{ui.mailNav.short}</span>
            </a>
          )}
          <span className={styles.divider} aria-hidden="true" />
          <LanguageSwitcher locale={locale} label={ui.languageSwitcher} />
        </div>
      </div>
    </header>
  );
}
