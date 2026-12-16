import type { CvText, Fact } from "../types";

// Generated from output/resume-source/de.json by sync-portfolio.py.
// Edit the JSON (shared with the PDF CV) and re-run the script.
export const facts: Fact[] = [
  {
    "value": "Seit 2019",
    "label": "Softwareentwicklung einschließlich Ausbildung; Entwickler seit 02.2022"
  },
  {
    "value": "AWS in Produktion",
    "label": "CDK, Lambda, ECS/Fargate, DynamoDB, Cognito, S3"
  },
  {
    "value": "KI-Engineering",
    "label": "IncidentLab: Bedrock-Agent mit RAG und eigenem MCP-Server"
  }
];

export const cv: CvText = {
  "eyebrow": "Lebenslauf",
  "headline": "Softwareentwickler | Full-Stack & Cloud Engineering",
  "summaryTitle": "Profil",
  "summary": [
    "Softwareentwickler mit Schwerpunkt Full-Stack und Cloud Engineering: TypeScript, React, Next.js, Node.js und AWS mit CDK. Seit 01.2024 in der Hypoport-Gruppe (Qualitypool GmbH, später 1Blick GmbH) in einem sechsköpfigen Team, davor Enterprise-SaaS bei der InVision AG; Softwareentwicklung seit 2019 einschließlich Ausbildung. Aktuelles Eigenprojekt: IncidentLab, eine KI-gestützte Ursachenanalyse mit AWS Bedrock, RAG und eigenem MCP-Server."
  ],
  "contactTitle": "Kontakt",
  "mailSubject": "Ihr Lebenslauf auf cekask.in",
  "mailButton": "E-Mail schreiben",
  "pdf": {
    "href": "/downloads/Vasili-Cekaskin-Lebenslauf.pdf",
    "label": "Lebenslauf als PDF herunterladen"
  },
  "aiLink": {
    "label": "KI-Arbeitsweise",
    "url": "https://howiuseai.cekask.in/de"
  },
  "skillsTitle": "Technische Kenntnisse",
  "skills": [
    {
      "group": "Fundierte Kenntnisse",
      "items": [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Node.js",
        "AWS (Cloud-Architektur, CDK)",
        "PostgreSQL",
        "DynamoDB",
        "REST",
        "GraphQL",
        "KI-gestützte Entwicklung und LLM-Integration"
      ]
    },
    {
      "group": "Gute Kenntnisse",
      "items": [
        "React Native",
        "Expo",
        "Docker",
        "AWS Bedrock",
        "RAG (Retrieval-Augmented Generation)",
        "MCP (Model Context Protocol)"
      ]
    }
  ],
  "experienceTitle": "Berufserfahrung",
  "experience": [
    {
      "period": "01.2024 – heute",
      "title": "Softwareentwickler · Hypoport-Gruppe: Qualitypool GmbH, später 1Blick GmbH",
      "place": "Baufinanzierung & Versicherung · AWS, Next.js, Claude Code · Sechsköpfiges Team in Holakratie",
      "points": [
        "**Vertriebspartnerportal MYQ:** Für über 5.000 Nutzer weiterentwickelt: Next.js mit Mantine UI und Clean Architecture, Nutzungsanalysen sowie Backoffice zur Inhaltspflege mit Hasura, PostgreSQL und GraphQL.",
        "**Digitale Selbstauskunft:** Entwicklung mit Next.js, ECS/Fargate und DynamoDB; automatische Vorgangsanlage in Europace, Architektur und Pairing mit einem Junior-Entwickler.",
        "**Datenmigration & Berechtigungen:** Ninox-Dokumentenmigration nach S3 mit rund 90 % weniger abgerufenen Daten; Prüfsummen und Vollständigkeitskontrollen. Zentrales Rollenmodell mit Cognito und Migration zweier Hasura-Datenbanken.",
        "**API-Integrationen & Datenjobs:** Automatisierte Datenverarbeitung über APIs (Europace, Ninox) mit zeitgesteuerten AWS-Lambda-Jobs; Überwachung von S3-Exporten, Dokumentenversand an den Vertrieb, Backups und geschützte Reports.",
        "**Cloud-Plattform & CI/CD:** Entwicklung über nahezu alle Services des Lerna-Monorepos hinweg; Infrastruktur mit AWS CDK, CI/CD mit CodeBuild, Build- und Abhängigkeitspflege, Framework-Upgrades und Expo-Releases.",
        "**Arbeitsweise & Zusammenarbeit:** Prioritätsorientierte, eigenverantwortliche Ticketbearbeitung und Code Reviews; Abstimmung mit Fachbereichen und Konzerngesellschaften, technische Bewertung von Drittsoftware (Make-or-Buy)."
      ]
    },
    {
      "period": "02.2022 – 11.2023",
      "title": "Softwareentwickler · InVision AG",
      "place": "Enterprise-SaaS (injixo) · Microservices, Ruby on Rails, Kubernetes · Teamübergreifende Entwicklung",
      "points": [
        "**ACD-Integrationen:** Anbindung von Five9, Talkdesk, Zendesk und Sikom mit Ruby on Rails; Wartung eines Go-Connectors.",
        "**Produktionsbetrieb & Observability:** Fehleranalyse und Verfügbarkeitsmessung mit Prometheus, Kibana/Elasticsearch und Kubernetes.",
        "**Lernplattform-Integration:** Docebo in injixo integriert; Nutzer- und Kursdaten synchronisiert und Kurszugriffe gesteuert.",
        "**Identity & Access Management:** SAML-2.0-Integration anhand der offiziellen OASIS-Spezifikation implementiert; IP-Allowlisting und Legacy-Migration."
      ]
    }
  ],
  "projectsTitle": "Ausgewähltes Projekt",
  "projects": [
    {
      "period": "12.2026",
      "title": "IncidentLab · KI-gestützte Ursachenanalyse · Eigenprojekt",
      "place": "Live-Demo: incidentlab.cekask.in · Code: github.com/VasiliCekaskin/incidentlab · AWS, RAG, MCP",
      "url": "https://incidentlab.cekask.in",
      "points": [
        "Webanwendung zur Analyse von IT-Störungen: Ein Sprachmodell wertet Kontextinformationen aus und unterstützt die Eingrenzung möglicher Fehlerursachen.",
        "RAG-Pipeline zur gezielten Suche nach relevantem Kontextwissen und dessen Bereitstellung für die KI-Analyse.",
        "Eigener MCP-Server als standardisierte Schnittstelle für den Zugriff auf Werkzeuge und Datenquellen. Bereitstellung der Anwendung auf AWS."
      ]
    }
  ],
  "educationTitle": "Ausbildung & Schulbildung",
  "education": [
    {
      "period": "08.2019 – 02.2022",
      "title": "Fachinformatiker Anwendungsentwicklung",
      "place": "InVision AG, Düsseldorf · Berufsausbildung",
      "points": [
        "Forecast-Backtesting als Premiumfunktion: API-Integration von Python-Prognosemodellen, Prognose-/Ist-Vergleich und clientseitiges Caching.",
        "Experimenteller WebSocket-Server in Crystal zur Live-Steuerung einer LED-Wand."
      ]
    },
    {
      "period": "08.2018 – 08.2019",
      "title": "Fachabitur",
      "place": "Franz-Jürgens-Berufskolleg, Düsseldorf",
      "points": []
    },
    {
      "period": "08.2015 – 04.2018",
      "title": "Industriemechaniker",
      "place": "BKS GmbH, Velbert · Berufsausbildung",
      "points": []
    },
    {
      "period": "08.2009 – 07.2015",
      "title": "Fachoberschulreife mit Qualifikationsvermerk",
      "place": "Käthe-Kollwitz-Realschule",
      "points": []
    }
  ],
  "languagesTitle": "Sprachkenntnisse",
  "languages": [
    "Deutsch – Muttersprache",
    "Englisch – fließend",
    "Russisch – fließend"
  ],
  "photoAlt": "Porträt von Vasili Cekaskin"
};
