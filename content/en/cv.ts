import type { CvText, Fact } from "../types";

/**
 * The CV. Every fact here comes from Vasili's own CV (Downloads, 2026) or
 * from his repositories; nothing is estimated. Keep the dates concrete
 * (MM.YYYY) and keep the German version in step.
 */

export const facts: Fact[] = [
  { value: "7+ years", label: "Building software since 08.2019, 4+ of them as a software engineer" },
  { value: "AWS in production", label: "CDK, ECS/Fargate, DynamoDB, Cognito, S3" },
  { value: "iOS & Android", label: "React Native (Expo) app built and shipped on my own" },
];

export const cv: CvText = {
  eyebrow: "Curriculum vitae",
  summaryTitle: "Profile",
  summary: [
    "Software engineer focused on TypeScript, AWS and React / React Native. I currently build and run customer-facing applications in mortgage finance, from the Next.js frontend through Node.js services to the AWS infrastructure in CDK, its CI/CD and its monitoring.",
    "Next to my job I built an iOS and Android app with React Native (Expo) on my own, from the data model and access rules through cloud storage and subscriptions to TestFlight builds. I take ownership, work closely with business stakeholders and learn unfamiliar systems quickly.",
  ],
  contactTitle: "Contact",
  mailSubject: "Your CV on cekask.in",
  mailButton: "Email me",
  printButton: "Print / save as PDF",

  skillsTitle: "Skills",
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Ruby"] },
    { group: "Web & mobile", items: ["React", "Next.js", "React Native (Expo)", "iOS & Android builds (EAS, TestFlight)"] },
    { group: "AWS", items: ["CDK", "ECS/Fargate", "S3", "CloudFront", "DynamoDB", "Cognito", "CloudWatch"] },
    { group: "Backend & data", items: ["Node.js", "REST & GraphQL APIs", "Third-party integrations", "PostgreSQL", "Row-level security"] },
    { group: "Delivery", items: ["CI/CD (GitHub Actions)", "Docker", "Automated testing", "Logging & monitoring", "Application security"] },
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
        "Contributed to migrating legacy functionality into the cloud-based platform.",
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
      title: "Mobile and web product for iOS, Android and the web",
      place: "Built on my own, next to my job",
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
        "Step-by-step guides that let people without a tech background get real tasks done with their own AI, starting with putting a website online. Next.js, German and English.",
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
