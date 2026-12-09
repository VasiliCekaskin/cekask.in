import type { CvText, Fact } from "../types";

// Facts confirmed by Vasili; keep both languages aligned.
export const facts: Fact[] = [
  {
    "value": "Since 2019",
    "label": "Including apprenticeship; software engineer since 02.2022"
  },
  {
    "value": "AWS in production",
    "label": "CDK, ECS/Fargate, DynamoDB, Cognito, S3"
  },
  {
    "value": "iOS & Android",
    "label": "Apps released via App Store Connect and Google Play at work, plus my own React Native (Expo) app"
  }
];

export const cv: CvText = {
  "eyebrow": "Curriculum vitae",
  "summaryTitle": "Profile",
  "summary": [
    "Software engineer since 2019, including my apprenticeship. At Qualitypool, I take ownership of customer applications built with TypeScript, React, Node.js and AWS, from requirements through operation, working directly with business stakeholders. Independent projects deepen my experience in product development and making AI useful to others."
  ],
  "contactTitle": "Contact",
  "mailSubject": "Your CV on cekask.in",
  "mailButton": "Email me",
  "printButton": "Print / save as PDF",
  "skillsTitle": "Skills",
  "skills": [
    {
      "group": "Languages",
      "items": [
        "TypeScript",
        "JavaScript",
        "SQL",
        "Ruby"
      ]
    },
    {
      "group": "Web & mobile",
      "items": [
        "React",
        "Next.js",
        "React Native (Expo)",
        "iOS & Android releases (App Store Connect, Google Play, EAS, TestFlight)"
      ]
    },
    {
      "group": "AWS",
      "items": [
        "CDK",
        "ECS/Fargate",
        "S3",
        "CloudFront",
        "DynamoDB",
        "Cognito",
        "CloudWatch"
      ]
    },
    {
      "group": "Backend & data",
      "items": [
        "Node.js",
        "REST & GraphQL APIs",
        "Third-party integrations",
        "PostgreSQL",
        "Row-level security"
      ]
    },
    {
      "group": "Delivery",
      "items": [
        "CI/CD (GitHub Actions)",
        "Docker",
        "Automated testing (Jest, Playwright, Cypress)",
        "Logging & monitoring"
      ]
    },
    {
      "group": "Ways of working",
      "items": [
        "Stakeholder collaboration",
        "AI-assisted development with review"
      ]
    }
  ],
  "experienceTitle": "Experience",
  "experience": [
    {
      "period": "01.2024 – present",
      "title": "Software Engineer",
      "place": "Qualitypool GmbH · mortgage and financial services",
      "points": [
        "Built a mortgage self-disclosure application from Next.js customer workflows to automatic case creation through the Europace API, on AWS ECS/Fargate, DynamoDB and Cognito.",
        "Advocated using existing Cognito groups for user roles, giving the project manager a clear, straightforward way to assign access without a separate authorization service.",
        "Develop and operate CDK-managed services for scheduled processing, S3 document synchronization, and reporting and exports secured with two-factor authentication.",
        "Modernized production applications through React and Next.js upgrades and a staged migration from Chakra UI to Mantine; agreed the approach with the team and checked changes through tests and CI.",
        "Managed, extended and released apps through App Store Connect and Google Play; resolved package-version conflicts during upgrades.",
        "Own the technical delivery of the projects I take on, from requirements through operation, working directly with the responsible business stakeholders."
      ]
    },
    {
      "period": "02.2022 – 11.2023",
      "title": "Software Engineer",
      "place": "InVision AG · workforce management (injixo)",
      "points": [
        "Integrated data from multiple ACD phone systems into injixo, a workforce-management SaaS serving thousands of customers, under high incoming data volumes.",
        "Contributed to contact-center call-volume forecasting and migrated legacy JavaScript functionality from Internet Explorer into the cloud platform.",
        "Integrated the Docebo LMS, implemented account-level network access controls and supported service-quality measurements."
      ]
    },
    {
      "period": "08.2019 – 02.2022",
      "title": "Apprenticeship: IT Specialist, Application Development (Fachinformatiker)",
      "place": "InVision AG, Düsseldorf",
      "points": [
        "Independently delivered a premium forecast-backtesting feature for a paying customer as my final apprenticeship project. Worked with the existing forecasting algorithms, integrated the feature into the forecast module and enabled it through the customer’s feature set."
      ]
    }
  ],
  "projectsTitle": "Selected independent work",
  "projects": [
    {
      "period": "Started 03.2026",
      "title": "TrackDemos: private music-demo sharing",
      "place": "Independent project with AI assistance · trackdemos.com",
      "url": "https://trackdemos.com",
      "points": [
        "Developed around my own needs as a musician: sharing unfinished recordings privately. Product design and implementation with AI assistance.",
        "React Native (Expo), Next.js and PostgreSQL (Supabase); database access rules, media on AWS S3 with signed CloudFront URLs. Web version live; iOS and Android under review by Apple and Google (9 December 2026)."
      ]
    },
    {
      "period": "Published 11.2026",
      "title": "DIY with AI",
      "place": "diywithai.cekask.in",
      "url": "https://diywithai.cekask.in/en",
      "points": [
        "Published guides in German and English for people without a technical background: business websites and workflows with existing tools. Reusable prompts, review steps and guidance on data handling and potential legal risks."
      ]
    },
    {
      "period": "Customer projects",
      "title": "Websites for two customers",
      "place": "Development, operation and search optimisation",
      "points": [
        "Created websites for two customers, covering technical setup, hosting, Google SEO and subsequent maintenance."
      ]
    }
  ],
  "educationTitle": "Education",
  "education": [
    {
      "period": "08.2018 – 08.2019",
      "title": "Fachabitur (university of applied sciences entrance qualification)",
      "place": "Franz-Jürgens-Berufskolleg, Düsseldorf",
      "points": []
    },
    {
      "period": "08.2015 – 04.2018",
      "title": "Industrial Mechanic, vocational training",
      "place": "BKS GmbH, Velbert",
      "points": []
    }
  ],
  "languagesTitle": "Languages",
  "languages": [
    "German (native)",
    "English (fluent)",
    "Russian (fluent)"
  ],
  "photoAlt": "Portrait of Vasili Cekaskin"
};
