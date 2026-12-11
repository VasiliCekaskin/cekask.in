import type { CvText, Fact } from "../types";

// Generated from output/resume-source/de.json by sync-portfolio.py.
// Edit the JSON (shared with the PDF CV) and re-run the script.
export const facts: Fact[] = [
  {
    "value": "Seit 2019",
    "label": "Einschließlich Ausbildung; Softwareentwickler seit 02.2022"
  },
  {
    "value": "AWS in Produktion",
    "label": "CDK, ECS/Fargate, Lambda, DynamoDB, Cognito, S3"
  },
  {
    "value": "Eigenes Produkt live",
    "label": "TrackDemos: Web, iOS und Android, über 40 registrierte Nutzer"
  }
];

export const cv: CvText = {
  "eyebrow": "Lebenslauf",
  "headline": "Softwareentwickler · TypeScript · AWS · Produktentwicklung",
  "summaryTitle": "Profil",
  "summary": [
    "Softwareentwickler seit 2019 (einschließlich Ausbildung) mit Schwerpunkt auf End-to-End-Produktentwicklung, AWS und Systemintegration. Erfahrung mit geschäftskritischen Anwendungen von der Anforderung bis zum Betrieb, Architekturentscheidungen und der Einarbeitung von Junior-Entwicklern. Mit TrackDemos ein eigenes Produkt mit Datenbankautorisierung, Medienverarbeitung und KI-Integration konzipiert, entwickelt und in Betrieb genommen."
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
      "group": "Sprachen & Frameworks",
      "items": [
        "TypeScript",
        "JavaScript",
        "SQL",
        "Ruby/Rails",
        "React",
        "Next.js",
        "Mantine",
        "React Native/Expo",
        "Go (Wartung)",
        "Crystal (experimentell)"
      ]
    },
    {
      "group": "AWS & Infrastruktur",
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
        "Kubernetes (Praxisgrundlagen)"
      ]
    },
    {
      "group": "Daten & Schnittstellen",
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
      "group": "Betrieb & Qualität",
      "items": [
        "Prometheus",
        "Kibana/Elasticsearch",
        "GitHub Actions",
        "EAS",
        "Jest",
        "Playwright",
        "Cypress",
        "Code Reviews",
        "KI-gestützte Entwicklung"
      ]
    }
  ],
  "experienceTitle": "Berufserfahrung",
  "experience": [
    {
      "period": "01.2024 – heute",
      "title": "Softwareentwickler · Qualitypool GmbH (Hypoport-Gruppe)",
      "place": "Baufinanzierung und Versicherung",
      "points": [
        "**Digitale Selbstauskunft:** Im Pairing mit einem Junior-Entwickler verantwortet und umgesetzt; Architektur für DynamoDB-Sitzungen und White-Label-URLs pro Vermittler geleitet. Die Next.js-App auf ECS/Fargate ersetzt die manuelle Datenerfassung in Europace durch automatische Vorgangsanlage.",
        "**Ninox-Dokumentenmigration:** Geschäftskritische Dokumente eigenverantwortlich nach S3 migriert: rund 90 % weniger abgerufene Daten, zentrale Ansicht wieder nutzbar. Vollständigkeitsprüfung vor jeder Löschung und Prüfsummen für geänderte Dateien.",
        "**Rollenmodell für MYQ:** Cognito-Gruppen als zentrale Rollenquelle eingeführt, zwei Hasura-Datenbanken migriert und beide Portal-Apps umgestellt. Rollen via Pre-Authentication-Lambda übernommen; als langfristige Lösung einen separaten Autorisierungsdienst empfohlen.",
        "**Plattform & Integrationen:** AWS-CDK-Services für geplante API-Datenjobs, S3-Backups und 2FA-geschützte Reports und Exporte; Code Reviews und Make-or-Buy-Bewertungen im selbstorganisierten Team.",
        "**Frontend & Mobile:** MYQ- und GraphQL-Backoffice-Features; Migration Chakra UI zu Mantine, React-/Next.js-Upgrades mit Tests und CI. Features und Expo-Upgrades in Kunden- und Partner-Apps; Store-Releases über GitHub Actions/EAS."
      ]
    },
    {
      "period": "02.2022 – 11.2023",
      "title": "Softwareentwickler · InVision AG",
      "place": "Workforce-Management-SaaS injixo",
      "points": [
        "**ACD-Integrationen:** Five9, Talkdesk, Zendesk und Sikom im Pairing mit einem Senior-Entwickler angebunden. Heterogene Datenströme nahezu in Echtzeit in ein einheitliches Datenmodell überführt, überwiegend mit Ruby on Rails; Grundlage für Prognosen und Personalplanung bei einem Produkt mit Tausenden Kunden. Go-Connector für ältere On-Premises-Anlagen gewartet.",
        "**Produktionsbetrieb & Observability:** Lastprobleme und Fehleranstiege nach Releases mit Prometheus und Kibana/Elasticsearch untersucht; mit DevOps an Kubernetes-Plattform, Verfügbarkeitsmessung und SLOs gearbeitet.",
        "**Lernplattform:** Docebo vollständig in injixo integriert; Schulungen im eigenen Branding, Synchronisation von Nutzer- und Kursdaten sowie Freigabe und Sperrung einzelner Kurse im Produkt.",
        "**Kontosicherheit & Legacy:** Konfigurierbares IP-Allowlisting implementiert; Ruby-Code in C++-Altsystemen über bestehenden Deployment-Prozess ausgeliefert und IE-JavaScript-Funktionen in die Cloud-Plattform migriert."
      ]
    },
    {
      "period": "08.2019 – 02.2022",
      "title": "Ausbildung · Fachinformatiker Anwendungsentwicklung",
      "place": "InVision AG, Düsseldorf",
      "points": [
        "**Forecast-Backtesting:** Premiumfunktion für einen zahlenden Kunden entwickelt und nach Release genutzt: schema-validierter API-Endpunkt vor Python-Prognosemodellen, Vergleich von Prognose und tatsächlichem ACD-Anrufvolumen sowie Diagramm mit clientseitigem Caching.",
        "**Experimentelle API-Integration:** WebSocket-Server in Crystal für eine LED-Wand zur Live-Steuerung einzelner Farbwerte entwickelt."
      ]
    }
  ],
  "projectsTitle": "Ausgewähltes Projekt",
  "projects": [
    {
      "period": "Seit 03.2026",
      "title": "TrackDemos · Plattform für private Musik-Demos",
      "place": "Live-Produkt: trackdemos.com · Next.js, Expo, Supabase, AWS CDK, RevenueCat",
      "url": "https://trackdemos.com",
      "points": [
        "**Produkt & Nutzung:** Allein konzipiert, entwickelt und betrieben; über 40 registrierte Nutzer, Hunderte Wiedergaben pro Monat, regelmäßige Uploads, sechs Sprachen. Web und API auf ECS/Fargate, iOS und Android mit Expo; plattformübergreifende Abos über RevenueCat. Web live, Apps in Store-Prüfung (12/2026).",
        "**Autorisierung:** Granulare Songrechte über PostgreSQL Row-Level Security, automatischer Rechteentzug bei Ende einer Freundschaft; SQL-Sicherheitstests und CI-geprüfte Allowlist für Service-Role-Zugriffe.",
        "**Medien-Pipeline:** AWS Lambda und ffmpeg erzeugen AAC-Dateien und Wellenformen aus privaten S3-Originalen. Fehlerbehandlung per SQS-DLQ; CloudFront-URLs mit 15 Minuten Gültigkeit.",
        "**KI & Kostenkontrolle:** Whisper und GPT-4o-mini für Pro-Nutzer; Transaktionssperren pro Nutzer in PostgreSQL mit Tages- und Monatskontingenten sowie maximal drei parallelen Jobs. Kritische Änderungen mit schriftlichem Plan, separatem KI-Review und eigener Freigabe."
      ]
    }
  ],
  "educationTitle": "Weitere Ausbildung",
  "education": [
    {
      "period": "08.2018 – 08.2019",
      "title": "Fachabitur",
      "place": "Franz-Jürgens-Berufskolleg, Düsseldorf",
      "points": []
    },
    {
      "period": "08.2015 – 04.2018",
      "title": "Ausbildung zum Industriemechaniker",
      "place": "BKS GmbH, Velbert",
      "points": []
    },
    {
      "period": "08.2009 – 07.2015",
      "title": "Fachoberschulreife mit Qualifikationsvermerk",
      "place": "Käthe-Kollwitz-Realschule, Ratingen",
      "points": []
    }
  ],
  "languagesTitle": "Sprachkenntnisse",
  "languages": [
    "Deutsch (Muttersprache)",
    "Englisch und Russisch (fließend)"
  ],
  "photoAlt": "Porträt von Vasili Cekaskin"
};
