import type { CvText, Fact } from "../types";

// Generated from output/resume-source/en.json by sync-portfolio.py.
// Edit the JSON (shared with the PDF CV) and re-run the script.
export const facts: Fact[] = [
  {
    "value": "Since 2019",
    "label": "Including apprenticeship; software engineer since 02.2022"
  },
  {
    "value": "AWS in production",
    "label": "CDK, ECS/Fargate, Lambda, DynamoDB, Cognito, S3"
  },
  {
    "value": "Own product live",
    "label": "TrackDemos: web, iOS and Android, 40+ registered users"
  }
];

export const cv: CvText = {
  "eyebrow": "Curriculum vitae",
  "headline": "Software Engineer · TypeScript · AWS · Product development",
  "summaryTitle": "Profile",
  "summary": [
    "Software engineer since 2019 (including apprenticeship), focused on end-to-end product development, AWS and system integration. Experience with business-critical applications from requirement to operation, architecture decisions and onboarding junior developers. Designed, built and launched my own product, TrackDemos, with database-level authorization, media processing and AI integration."
  ],
  "contactTitle": "Contact",
  "mailSubject": "Your CV on cekask.in",
  "mailButton": "Email me",
  "pdf": {
    "href": "/downloads/Vasili-Cekaskin-CV.pdf",
    "label": "Download CV as PDF"
  },
  "aiLink": {
    "label": "How I work with AI",
    "url": "https://howiuseai.cekask.in/en"
  },
  "skillsTitle": "Technical skills",
  "skills": [
    {
      "group": "Languages & frameworks",
      "items": [
        "TypeScript",
        "JavaScript",
        "SQL",
        "Ruby/Rails",
        "React",
        "Next.js",
        "Mantine",
        "React Native/Expo",
        "Go (maintenance)",
        "Crystal (experimental)"
      ]
    },
    {
      "group": "AWS & infrastructure",
      "items": [
        "CDK",
        "ECS/Fargate",
        "Lambda",
        "S3",
        "SQS",
        "CloudFront",
        "DynamoDB",
        "Cognito",
        "CloudWatch",
        "Docker",
        "Kubernetes (working knowledge)"
      ]
    },
    {
      "group": "Data & interfaces",
      "items": [
        "PostgreSQL (RLS)",
        "Hasura",
        "GraphQL",
        "REST",
        "Whisper",
        "GPT-4o-mini"
      ]
    },
    {
      "group": "Operations & quality",
      "items": [
        "Prometheus",
        "Kibana/Elasticsearch",
        "GitHub Actions",
        "EAS",
        "Jest",
        "Playwright",
        "Cypress",
        "Code reviews",
        "AI-assisted development"
      ]
    }
  ],
  "experienceTitle": "Experience",
  "experience": [
    {
      "period": "01.2024 – present",
      "title": "Software Engineer · Qualitypool GmbH (Hypoport group)",
      "place": "Mortgage and insurance",
      "points": [
        "**Digital self-disclosure:** Owned and built in pairing with a junior developer; led the architecture for DynamoDB sessions and white-label URLs per broker. The Next.js app on ECS/Fargate replaces manual data entry in Europace with automatic case creation.",
        "**Ninox document migration:** Migrated business-critical documents to S3 on my own responsibility: around 90 % less data fetched, central view usable again. Completeness check before every deletion and checksums for changed files.",
        "**Role model for MYQ:** Introduced Cognito groups as the central source of roles, migrated two Hasura databases and switched both portal apps over. Roles carried over via a pre-authentication Lambda; recommended a separate authorization service as the long-term solution.",
        "**Platform & integrations:** AWS CDK services for scheduled API data jobs, S3 backups and 2FA-protected reports and exports; code reviews and make-or-buy assessments in a self-organizing team.",
        "**Frontend & mobile:** MYQ and GraphQL backoffice features; migration from Chakra UI to Mantine, React/Next.js upgrades with tests and CI. Features and Expo upgrades in customer and partner apps; store releases via GitHub Actions/EAS."
      ]
    },
    {
      "period": "02.2022 – 11.2023",
      "title": "Software Engineer · InVision AG",
      "place": "Workforce-management SaaS injixo",
      "points": [
        "**ACD integrations:** Integrated Five9, Talkdesk, Zendesk and Sikom in pairing with a senior engineer. Brought heterogeneous near-real-time data streams into one data model, mainly with Ruby on Rails; the foundation for forecasts and staff scheduling in a product with thousands of customers. Maintained a Go connector for legacy on-premises systems.",
        "**Production operations & observability:** Investigated load problems and error spikes after releases with Prometheus and Kibana/Elasticsearch; worked with DevOps on the Kubernetes platform, availability measurement and SLOs.",
        "**Learning platform:** Fully integrated Docebo into injixo; trainings under injixo's own branding, synchronization of user and course data, and enabling or blocking individual courses in the product.",
        "**Account security & legacy:** Implemented configurable IP allowlisting; shipped Ruby code in legacy C++ systems through the existing deployment process and migrated Internet Explorer JavaScript functionality to the cloud platform."
      ]
    },
    {
      "period": "08.2019 – 02.2022",
      "title": "Apprenticeship · IT Specialist, Application Development",
      "place": "InVision AG, Düsseldorf",
      "points": [
        "**Forecast backtesting:** Built a premium feature for a paying customer, used after release: schema-validated API endpoint in front of Python forecasting models, comparison of forecast and actual ACD call volume, and a chart with client-side caching.",
        "**Experimental API integration:** Built a WebSocket server in Crystal for an LED wall to control individual color values live."
      ]
    }
  ],
  "projectsTitle": "Selected project",
  "projects": [
    {
      "period": "Since 03.2026",
      "title": "TrackDemos · Platform for private music demos",
      "place": "Live product: trackdemos.com · Next.js, Expo, Supabase, AWS CDK, RevenueCat",
      "url": "https://trackdemos.com",
      "points": [
        "**Product & usage:** Designed, built and run on my own; over 40 registered users, hundreds of plays per month, regular uploads, six languages. Web and API on ECS/Fargate, iOS and Android with Expo; cross-platform subscriptions via RevenueCat. Web live, apps in store review (12/2026).",
        "**Authorization:** Fine-grained per-song permissions via PostgreSQL row-level security, access revoked automatically when a friendship ends; SQL security tests and a CI-checked allowlist for service-role access.",
        "**Media pipeline:** AWS Lambda and ffmpeg create AAC files and waveforms from private S3 originals. Error handling via SQS DLQ; CloudFront URLs valid for 15 minutes.",
        "**AI & cost control:** Whisper and GPT-4o-mini for Pro users; per-user transaction locks in PostgreSQL with daily and monthly quotas and at most three parallel jobs. Critical changes require a written plan, a separate AI review and my own approval."
      ]
    }
  ],
  "educationTitle": "Further education",
  "education": [
    {
      "period": "08.2018 – 08.2019",
      "title": "Fachabitur (entrance qualification, university of applied sciences)",
      "place": "Franz-Jürgens-Berufskolleg, Düsseldorf",
      "points": []
    },
    {
      "period": "08.2015 – 04.2018",
      "title": "Apprenticeship as industrial mechanic",
      "place": "BKS GmbH, Velbert",
      "points": []
    },
    {
      "period": "08.2009 – 07.2015",
      "title": "Fachoberschulreife mit Qualifikationsvermerk (FOR-Q)",
      "place": "Käthe-Kollwitz-Realschule, Ratingen",
      "points": []
    }
  ],
  "languagesTitle": "Languages",
  "languages": [
    "German (native)",
    "English and Russian (fluent)"
  ],
  "photoAlt": "Portrait of Vasili Cekaskin"
};
