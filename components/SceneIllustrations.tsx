import styles from "./Portfolio.module.css";
import type { Locale } from "@/i18n/config";

export function WorkflowIllustration({ locale }: { locale: Locale }) {
  return (
    <svg className={styles.scene} viewBox="0 0 360 112" role="img" aria-label={locale === "de" ? "Informationen fließen vom Kundenformular durch verbundene Services" : "Information flows from a customer form through connected services"}>
      <path className={styles.flowLine} d="M77 56h78m78 0h50" />
      <rect className={styles.sceneCard} x="14" y="25" width="64" height="62" rx="8" />
      <path className={styles.sceneLine} d="M26 40h36M26 50h26M26 68h36" />
      <rect className={styles.sceneCard} x="155" y="25" width="78" height="62" rx="8" />
      <path className={styles.sceneLine} d="M168 43h52M168 54h38M168 68h45" />
      <circle className={styles.sceneNode} cx="319" cy="56" r="24" />
      <path className={styles.nodeGlyph} d="M308 51h22M308 57h22M308 63h22" />
      <circle className={styles.packet} r="5" cx="82" cy="56" />
      <circle className={`${styles.packet} ${styles.packetDelay}`} r="4" cx="85" cy="56" />
    </svg>
  );
}

export function ProductIllustration({ locale }: { locale: Locale }) {
  return (
    <svg className={styles.scene} viewBox="0 0 360 112" role="img" aria-label={locale === "de" ? "Mobile App und Webprodukt greifen auf dieselbe Datenbasis zu" : "A product experience connects mobile and web devices to one shared data layer"}>
      <rect className={styles.device} x="34" y="12" width="64" height="88" rx="12" />
      <rect className={styles.deviceScreen} x="41" y="21" width="50" height="68" rx="6" />
      <circle className={styles.sceneNode} cx="66" cy="42" r="11" />
      <path className={styles.sceneLine} d="M51 62h30M51 69h23M51 78h30" />
      <path className={styles.flowLine} d="M98 56h67m0 0h91" />
      <rect className={styles.browser} x="255" y="23" width="76" height="65" rx="8" />
      <path className={styles.browserBar} d="M255 37h76" />
      <circle className={styles.browserDot} cx="267" cy="30" r="2" /><circle className={styles.browserDot} cx="275" cy="30" r="2" />
      <path className={styles.sceneLine} d="M267 51h50M267 61h37M267 74h50" />
      <circle className={styles.packet} r="5" cx="105" cy="56" />
      <circle className={`${styles.packet} ${styles.packetDelay}`} r="4" cx="110" cy="56" />
    </svg>
  );
}

export function GuideIllustration({ locale }: { locale: Locale }) {
  return (
    <svg className={styles.scene} viewBox="0 0 360 112" role="img" aria-label={locale === "de" ? "Aus einer Frage entsteht eine praktische Anleitung" : "A friendly exchange turns a question into a practical guide"}>
      <path className={styles.bubbleBack} d="M35 24h94a12 12 0 0 1 12 12v23a12 12 0 0 1-12 12H76l-18 15v-15H35a12 12 0 0 1-12-12V36a12 12 0 0 1 12-12Z" />
      <path className={styles.sceneLine} d="M44 40h68M44 50h48" />
      <path className={styles.bubbleFront} d="M214 34h94a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12h-8v13l-18-13h-68a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12Z" />
      <path className={styles.nodeGlyph} d="m246 57 8 8 17-19" />
      <circle className={styles.spark} cx="174" cy="32" r="4" />
      <path className={styles.sparkRay} d="M174 18v6m0 16v6m-14-14h6m16 0h6" />
    </svg>
  );
}
