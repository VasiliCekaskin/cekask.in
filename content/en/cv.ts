import type { CvText, Fact } from "../types";

// Generated from output/resume-source/en.json by sync-portfolio.py.
// Edit the JSON (shared with the PDF CV) and re-run the script.
export const facts: Fact[] = [
  {
    "value": "Since 2019",
    "label": "Building software, including apprenticeship; engineer since 02.2022"
  },
  {
    "value": "AWS in production",
    "label": "CDK, Lambda, ECS/Fargate, DynamoDB, Cognito, S3"
  },
  {
    "value": "AI engineering",
    "label": "IncidentLab: Bedrock agent with RAG and my own MCP server"
  }
];

export const cv: CvText = {
  "eyebrow": "Curriculum vitae",
  "headline": "Software Engineer | Full-Stack & Cloud Engineering",
  "summaryTitle": "Profile",
  "summary": [
    "Software engineer focused on full-stack and cloud engineering: TypeScript, React, Next.js, Node.js and AWS with CDK. Since 01.2024 in the Hypoport group (Qualitypool GmbH, later 1Blick GmbH) in a six-person team, before that enterprise SaaS at InVision AG; building software since 2019, including my apprenticeship. Current personal project: IncidentLab, AI-assisted root-cause analysis with AWS Bedrock, RAG and my own MCP server."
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
      "group": "Strong",
      "items": [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Node.js",
        "AWS (cloud architecture, CDK)",
        "PostgreSQL",
        "DynamoDB",
        "REST",
        "GraphQL",
        "AI-assisted development and LLM integration"
      ]
    },
    {
      "group": "Good",
      "items": [
        "React Native",
        "Expo",
        "Docker",
        "AWS Bedrock",
        "RAG (retrieval-augmented generation)",
        "MCP (Model Context Protocol)"
      ]
    }
  ],
  "experienceTitle": "Experience",
  "experience": [
    {
      "period": "01.2024 – present",
      "title": "Software Engineer · Hypoport group: Qualitypool GmbH, later 1Blick GmbH",
      "place": "Mortgage & insurance · AWS, Next.js, Claude Code · Six-person team working in holacracy",
      "points": [
        "**Partner portal MYQ:** Developed further for more than 5,000 users: Next.js with Mantine UI and Clean Architecture, usage analytics, and a back office for content management with Hasura, PostgreSQL and GraphQL.",
        "**Digital self-disclosure:** Built with Next.js, ECS/Fargate and DynamoDB; automatic case creation in Europace; architecture and pairing with a junior developer.",
        "**Data migration & permissions:** Ninox document migration to S3 with around 90 % less data fetched; checksums and completeness checks. Central role model with Cognito and migration of two Hasura databases.",
        "**API integrations & data jobs:** Automated data processing via APIs (Europace, Ninox) with scheduled AWS Lambda jobs; monitoring of S3 exports, document delivery to sales, backups and protected reports.",
        "**Cloud platform & CI/CD:** Development across almost all services of the Lerna monorepo; infrastructure with AWS CDK, CI/CD with CodeBuild, build and dependency maintenance, framework upgrades and Expo releases.",
        "**Working style & collaboration:** Priority-driven, self-directed ticket work and code reviews; coordination with business departments and group companies, technical assessment of third-party software (make or buy)."
      ]
    },
    {
      "period": "02.2022 – 11.2023",
      "title": "Software Engineer · InVision AG",
      "place": "Enterprise SaaS (injixo) · Microservices, Ruby on Rails, Kubernetes · Cross-team development",
      "points": [
        "**ACD integrations:** Connected Five9, Talkdesk, Zendesk and Sikom with Ruby on Rails; maintained a Go connector.",
        "**Production operations & observability:** Error analysis and availability measurement with Prometheus, Kibana/Elasticsearch and Kubernetes.",
        "**Learning platform integration:** Integrated Docebo into injixo; synchronized user and course data and controlled course access.",
        "**Identity & access management:** Implemented a SAML 2.0 integration based on the official OASIS specification; IP allowlisting and legacy migration."
      ]
    }
  ],
  "projectsTitle": "Selected project",
  "projects": [
    {
      "period": "12.2026",
      "title": "IncidentLab · AI-assisted root-cause analysis · Personal project",
      "place": "Live demo: incidentlab.cekask.in · Code: github.com/VasiliCekaskin/incidentlab · AWS, RAG, MCP",
      "url": "https://incidentlab.cekask.in",
      "points": [
        "Web application for analysing IT incidents: a language model evaluates context information and helps narrow down possible root causes.",
        "RAG pipeline that searches for relevant context knowledge and provides it to the AI analysis.",
        "Own MCP server as a standardized interface for accessing tools and data sources. Application deployed on AWS."
      ]
    }
  ],
  "educationTitle": "Education & training",
  "education": [
    {
      "period": "08.2019 – 02.2022",
      "title": "IT Specialist for Application Development (Fachinformatiker)",
      "place": "InVision AG, Düsseldorf · Apprenticeship",
      "points": [
        "Forecast backtesting as a premium feature: API integration of Python forecasting models, forecast vs. actual comparison and client-side caching.",
        "Experimental WebSocket server in Crystal for controlling an LED wall live."
      ]
    },
    {
      "period": "08.2018 – 08.2019",
      "title": "Fachabitur (entrance qualification for universities of applied sciences)",
      "place": "Franz-Jürgens-Berufskolleg, Düsseldorf",
      "points": []
    },
    {
      "period": "08.2015 – 04.2018",
      "title": "Industrial mechanic",
      "place": "BKS GmbH, Velbert · Apprenticeship",
      "points": []
    },
    {
      "period": "08.2009 – 07.2015",
      "title": "Fachoberschulreife with qualification for upper secondary school",
      "place": "Käthe-Kollwitz-Realschule",
      "points": []
    }
  ],
  "languagesTitle": "Languages",
  "languages": [
    "German – native",
    "English – fluent",
    "Russian – fluent"
  ],
  "photoAlt": "Portrait of Vasili Cekaskin"
};
