import type { Profile } from "./types";

/**
 * Personal facts that don't change between languages. Translatable text
 * lives in `content/en` and `content/de`. A `null` URL hides that link.
 */

/** The playground with everything vibecoded for fun. Its legal pages are the ones on this site. */
export const VIBED_URL = "https://vibed.cekask.in";

/** DIY with AI: the step-by-step AI guides. Its legal pages are the ones on this site. */
export const DIY_URL = "https://diywithai.cekask.in";

export const profile: Profile = {
  name: "Vasili Cekaskin",
  url: "https://cekask.in",

  portrait: { src: "/vasili-portrait.png", width: 800, height: 800 },

  openToWork: true,

  email: "vasili@cekask.in",

  phone: "+49 176 439 509 21",

  social: {
    github: {
      label: "GitHub",
      url: "https://github.com/VasiliCekaskin",
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/vasili-cekaskin-58350a221/",
    },
  },
};
