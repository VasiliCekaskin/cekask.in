/**
 * Shapes for everything in `content/`. Components only ever read these
 * types, so editing copy never requires touching a component.
 *
 * Convention for unknown facts: use `null`. Components skip anything that is
 * `null`, so a missing URL never renders as a broken link.
 */

export type ExternalLink = {
  label: string;
  /** `null` = not provided yet; the link is hidden until it is set. */
  url: string | null;
};

/** Facts that are the same in every language. */
export type Profile = {
  name: string;
  /** Production origin, used for canonical URLs, sitemap, and Open Graph. */
  url: string;
  /** Portrait on the CV and the link preview card, from /public. */
  portrait: { src: string; width: number; height: number };
  /** Green "open to a new role" flag. False hides it everywhere. */
  openToWork: boolean;
  email: string | null;
  /** Shown on the CV page and in the PDF CV. `null` hides it. */
  phone: string | null;
  social: {
    github: ExternalLink;
    linkedin: ExternalLink;
  };
};

/** Translatable text for the page head, availability flag, and SEO. */
export type SiteText = {
  role: string;
  location: string;
  /** One sentence under the name; also the headline of the link preview card. */
  headline: string;
  availability: { headline: string; detail: string };
  seo: { title: string; description: string };
};

/** Short proof points under the CV head. */
export type Fact = {
  value: string;
  label: string;
};

/** One dated entry: a job, a project, a school. */
export type CvEntry = {
  /** Use confirmed dates, or a confirmed duration when exact dates are unknown. */
  period: string;
  title: string;
  place: string;
  url?: string;
  points: string[];
};

export type CvText = {
  eyebrow: string;
  summaryTitle: string;
  summary: string[];
  contactTitle: string;
  /** Prefilled subject of the "email me" buttons. */
  mailSubject: string;
  mailButton: string;
  /** The finished PDF CV in /public, offered as a download instead of printing the page. */
  pdf: { href: string; label: string };
  /** Headline under the name, identical to the PDF CV. */
  headline: string;
  /** Link to the "how I work with AI" page, as in the PDF header. */
  aiLink: { label: string; url: string };
  skillsTitle: string;
  skills: { group: string; items: string[] }[];
  experienceTitle: string;
  experience: CvEntry[];
  projectsTitle: string;
  projects: CvEntry[];
  educationTitle: string;
  education: CvEntry[];
  languagesTitle: string;
  languages: string[];
  photoAlt: string;
};

/** Interface labels: navigation, buttons, screen reader text. */
export type UiText = {
  skipLink: string;
  languageSwitcher: string;
  /** Appended (visually hidden) to links that open in a new tab. */
  newTab: string;
  factsLabel: string;
  footer: {
    note: string;
    /** Small print about how the page was made. */
    colophon: string;
    legalLabel: string;
    impressum: string;
    datenschutz: string;
    /** Quiet link to the playground on vibed.cekask.in. */
    vibed: string;
  };
  /** Header email button (full label, and the short one on phones). */
  mailNav: { label: string; short: string };
  legal: {
    impressumTitle: string;
    datenschutzTitle: string;
    draftNotice: string;
  };
};

/** Everything a page needs in one language. Both locales must match it. */
export type Content = {
  site: SiteText;
  facts: Fact[];
  cv: CvText;
  ui: UiText;
};

export type LegalConfig = {
  showDraftNotice: boolean;
  name: string;
  street: string | null;
  postalCodeAndCity: string | null;
  email: string | null;
  phone: string | null;
  vatId: string | null;
  hosting: {
    provider: string | null;
    address: string | null;
    privacyPolicyUrl: string | null;
  };
  supervisoryAuthority: { name: string; url: string };
  /**
   * Every website these legal pages cover. The subdomains link here for
   * their imprint and privacy policy instead of having their own.
   */
  sites: { domain: string; name: string; url: string }[];
  lastUpdated: string | null;
};
