import type { LegalConfig } from "./types";

/**
 * Details for the Impressum and Datenschutzerklärung.
 *
 * IMPORTANT: These pages are not legal advice and have not been reviewed by a
 * lawyer. Set `showDraftNotice: true` to mark both pages as a draft again.
 *
 * While a value is `null`, the page shows a clearly marked placeholder.
 */
export const legal: LegalConfig = {
  showDraftNotice: false,

  /** Name as it should appear in the Impressum. */
  name: "Vasili Cekaskin",
  street: "Westtangente 71",
  postalCodeAndCity: "40880 Ratingen",

  // TODO: confirm. Uses the same address as the contact section by default.
  email: "vasili@cekask.in",
  // Optional — check whether a second fast contact channel is needed for you.
  phone: null,

  // TODO: only needed if you have one (e.g. when working as a freelancer).
  vatId: null,

  hosting: {
    provider: "Vercel Inc.",
    address: "440 N Barranca Ave #4133, Covina, CA 91723, USA",
    privacyPolicyUrl: "https://vercel.com/legal/privacy-policy",
  },

  /** Competent data protection authority — NRW for the Düsseldorf area. */
  supervisoryAuthority: {
    name: "Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen",
    url: "https://www.ldi.nrw.de",
  },

  // All sites except incidentlab.cekask.in are hosted on Vercel (cekask.in and
  // diywithai checked via response headers, 19.11.2026). incidentlab.cekask.in
  // (IncidentLab, code/incidentlab) runs on AWS: section 2a of the privacy
  // policy. If a site moves, update the hosting sections.
  sites: [
    { domain: "cekask.in", name: "Vasili Cekaskin, CV", url: "https://cekask.in" },
    { domain: "vibed.cekask.in", name: "vibed. (games and experiments)", url: "https://vibed.cekask.in" },
    { domain: "diywithai.cekask.in", name: "DIY with AI", url: "https://diywithai.cekask.in" },
    { domain: "howiuseai.cekask.in", name: "How I approach AI", url: "https://howiuseai.cekask.in" },
    { domain: "incidentlab.cekask.in", name: "IncidentLab (AI root-cause analysis)", url: "https://incidentlab.cekask.in" },
  ],

  lastUpdated: "16.12.2026",
};
