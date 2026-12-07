import type { CvText, Fact } from "../types";

/**
 * The CV. Every fact here comes from Vasili's own CV (Downloads, 2026) or
 * from his repositories; nothing is estimated. Keep the dates concrete
 * (MM.YYYY) and keep the German version in step.
 */

export const facts: Fact[] = [
  { value: "7+ years", label: "Building software since 08.2019, 4+ of them as a software engineer" },
  { value: "AWS in production", label: "CDK, ECS/Fargate, DynamoDB, Cognito, S3" },
  { value: "iOS & Android", label: "Apps released via App Store Connect and Google Play at work, plus my own React Native (Expo) app" },
];

export const cv: CvText = {
  eyebrow: "Curriculum vitae",
  summaryTitle: "Profile",
  summary: [
    "I work as a software engineer across TypeScript, AWS and React / React Native. At Qualitypool, I develop and operate customer-facing mortgage applications, from Next.js interfaces to Node.js services and CDK-managed infrastructure.",
    "Alongside work, I built an iOS and Android app with React Native (Expo), covering the data model, access rules, cloud storage, subscriptions and TestFlight builds. I work with business stakeholders and contribute across the parts of a feature I know.",
  ],
  contactTitle: "Contact",
  mailSubject: "Your CV on cekask.in",
  mailButton: "Email me",
  printButton: "Print / save as PDF",

  skillsTitle: "Skills",
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Ruby"] },
    { group: "Web & mobile", items: ["React", "Next.js", "React Native (Expo)", "iOS & Android releases (App Store Connect, Google Play, EAS, TestFlight)"] },
    { group: "AWS", items: ["CDK", "ECS/Fargate", "S3", "CloudFront", "DynamoDB", "Cognito", "CloudWatch"] },
    { group: "Backend & data", items: ["Node.js", "REST & GraphQL APIs", "Third-party integrations", "PostgreSQL", "Row-level security"] },
    { group: "Delivery", items: ["CI/CD (GitHub Actions)", "Docker", "Automated testing (Jest, Playwright, Cypress)", "Logging & monitoring", "Application security"] },
    { group: "Ways of working", items: ["Stakeholder collaboration", "AI-assisted development with review"] },
  ],

  experienceTitle: "Experience",
  experience: [
    {
      period: "01.2024 – present",
      title: "Software Engineer",
      place: "Qualitypool GmbH · mortgage and financial services",
      points: [
        "Delivered a mortgage self-disclosure application end to end: customer-facing workflows in Next.js through automated case creation in Europace via its API, running on AWS ECS/Fargate with DynamoDB and Amazon Cognito.",
        "Develop and operate AWS CDK-managed services: containerized applications, scheduled processing, S3 document synchronization and a reporting and export service secured with two-factor authentication.",
        "Modernized production applications through React and Next.js upgrades and a Chakra UI to Mantine migration; improved automated testing, CI/CD, logging and monitoring.",
        "Managed, extended and released mobile applications through App Store Connect and the Google Play Store.",
        "Resolved upgrade issues caused by mismatched package versions, so upgrades could ship without breaking the apps.",
        "Work directly with business stakeholders to turn financial-services requirements into secure features, APIs and external integrations.",
      ],
    },
    {
      period: "02.2022 – 11.2023",
      title: "Software Engineer",
      place: "InVision AG · workforce management (injixo)",
      points: [
        "Integrated the Docebo LMS with the injixo workforce-management platform, connecting third-party services to established product workflows.",
        "Implemented configurable account-level network access controls and supported service-quality measurements.",
        "Integrated customer data from many different ACDs (the phone systems that route contact-center calls) into injixo, a SaaS used by thousands of customers, under a heavy load of incoming data.",
        "Worked on the injixo forecast, which predicts incoming call volume for contact centers.",
        "Extended and migrated legacy functionality, written in old JavaScript for the now-deprecated Internet Explorer, into the cloud-based platform.",
        "Worked in the integrations, forecast and DevOps teams (4–10 people each) across my apprenticeship and engineering role.",
      ],
    },
    {
      period: "08.2019 – 02.2022",
      title: "Apprenticeship: IT Specialist, Application Development (Fachinformatiker)",
      place: "InVision AG, Düsseldorf",
      points: [
        "Extended the API of an internal wall installation together with another apprentice and connected it to an external beat-making device; learned Crystal to build the integration.",
      ],
    },
  ],

  projectsTitle: "Independent projects",
  projects: [
    {
      period: "03.2026 – present",
      title: "TrackDemos: privacy-first music-demo sharing for iOS, Android and the web",
      place: "Built on my own, next to my job · trackdemos.com",
      url: "https://trackdemos.com",
      points: [
        "One React Native (Expo) codebase for iOS and Android, plus a Next.js web app and API, on a shared PostgreSQL (Supabase) backend.",
        "Authorization in the database with PostgreSQL row-level security; schema changes shipped as backward-compatible migrations.",
        "Media storage on AWS S3 behind CloudFront signed URLs, provisioned with CDK; sign-in with Apple and Google; in-app subscriptions.",
        "Automated EAS builds to TestFlight with GitHub Actions. Works with AI coding agents under rule-based review and verification gates.",
      ],
    },
    {
      period: "11.2026 – present",
      title: "DIY with AI",
      place: "diywithai.cekask.in",
      url: "https://diywithai.cekask.in/en",
      points: [
        "Completely free step-by-step guides for a modern problem: getting real tasks done with your own AI without a tech background, starting with putting a business website online. Next.js, German and English.",
      ],
    },
  ],

  // The apprenticeship (08.2019 – 02.2022) is listed under experience.
  educationTitle: "Education",
  education: [
    {
      period: "08.2018 – 08.2019",
      title: "Fachabitur (university of applied sciences entrance qualification)",
      place: "Franz-Jürgens-Berufskolleg, Düsseldorf",
      points: [],
    },
    {
      period: "08.2015 – 04.2018",
      title: "Industrial Mechanic, vocational training",
      place: "BKS GmbH, Velbert",
      points: [],
    },
  ],

  languagesTitle: "Languages",
  languages: ["German (native)", "English (fluent)", "Russian (fluent)"],
  photoAlt: "Portrait of Vasili Cekaskin",
};
