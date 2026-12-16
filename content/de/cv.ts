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
    "Softwareentwickler mit Schwerpunkt Full-Stack und Cloud Engineering: TypeScript, React, Next.js, Node.js und AWS mit CDK. Seit 01.2024 in der Hypoport-Gruppe (Qualitypool GmbH, später 1Blick GmbH) in einem sechsköpfigen Team, davor Enterprise-SaaS bei der InVision AG; Softwareentwicklung seit 2019 einschließlich Ausbildung. Aktuelles Eigenprojekt: IncidentLab, eine KI-gestützte Ursachenanalyse mit AWS Bedrock, RAG und eigenem MCP-Server, gemessen in 98 bewerteten Läufen (beste Konfiguration: 86 % der Ursachen gefunden, 44 von 44 Prompt-Injection-Angriffen abgewehrt)."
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
      "place": "Live-Demo: incidentlab.cekask.in · Code: github.com/VasiliCekaskin/incidentlab · Amazon Bedrock, RAG, MCP, AWS CDK",
      "url": "https://incidentlab.cekask.in",
      "points": [
        "**Agent & Werkzeuge:** Ein Bedrock-Agent untersucht simulierte Störungen über meinen eigenen MCP-Server (9 Werkzeuge, rollenbasierter Zugriff, in der Demo nur lesend, Audit-Log) und liefert eine schemageprüfte Diagnose mit belegten Hinweisen.",
        "**RAG:** Runbook-Suche mit BM25, Titan-Embeddings und hybridem Ranking im direkten Vergleich; die hybride Suche steigerte Amazon Nova Lite von 43 % auf 71 % gelöste Störungen.",
        "**Evaluation:** 98 regelbasiert bewertete Läufe über 7 Störungen; die beste Konfiguration fand 86 % der Ursachen; 100 % der zitierten Belege in den Werkzeugausgaben nachweisbar; 44 von 44 Prompt-Injection-Angriffen abgewehrt; 0,0013 bis 0,04 $ pro Lauf.",
        "**Automatische KI-Kostenbegrenzung:** Jeder Lauf ist auf 10 Modellaufrufe und feste Token-Limits begrenzt. Vor dem Start werden seine maximal möglichen Kosten per atomarem, bedingtem DynamoDB-Schreibvorgang gegen ein Tagesbudget von 3 $ reserviert, sodass parallele Läufe es nicht überschreiten können; 6 Läufe pro Besucher und Stunde. Bei 100 % des Monatsbudgets von 20 $ hängt eine AWS-Budgets-Aktion eine Deny-Policy an, die jeden Bedrock-Aufruf sperrt, unabhängig vom Anwendungscode.",
        "**Deployment:** Serverless auf AWS, definiert mit CDK und durch Infrastrukturtests abgesichert; ein Fork, ein Setup-Skript und ein GitHub-Actions-Workflow stellen das gesamte System bereit."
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
