import type { CvText, Fact } from "../types";

// Facts confirmed by Vasili; keep both languages aligned.
export const facts: Fact[] = [
  {
    "value": "Seit 2019",
    "label": "Einschließlich Ausbildung; Softwareentwickler seit 02.2022"
  },
  {
    "value": "AWS in Produktion",
    "label": "CDK, ECS/Fargate, DynamoDB, Cognito, S3"
  },
  {
    "value": "iOS & Android",
    "label": "Apps im Job über App Store Connect und Google Play veröffentlicht, dazu eine eigene React-Native-App (Expo)"
  }
];

export const cv: CvText = {
  "eyebrow": "Lebenslauf",
  "summaryTitle": "Profil",
  "summary": [
    "Softwareentwickler seit 2019, einschließlich Ausbildung. Bei Qualitypool verantworte ich Kundenanwendungen mit TypeScript, React, Node.js und AWS von der Anforderung bis zum Betrieb, in direkter Abstimmung mit den Fachbereichen. Eigene Projekte vertiefen meine Erfahrung in Produktentwicklung und der verständlichen Vermittlung von KI-Anwendungen."
  ],
  "contactTitle": "Kontakt",
  "mailSubject": "Ihr Lebenslauf auf cekask.in",
  "mailButton": "E-Mail schreiben",
  "printButton": "Drucken / als PDF speichern",
  "skillsTitle": "Kenntnisse",
  "skills": [
    {
      "group": "Sprachen",
      "items": [
        "TypeScript",
        "JavaScript",
        "SQL",
        "Ruby"
      ]
    },
    {
      "group": "Web & Mobile",
      "items": [
        "React",
        "Next.js",
        "React Native (Expo)",
        "iOS- & Android-Releases (App Store Connect, Google Play, EAS, TestFlight)"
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
      "group": "Backend & Daten",
      "items": [
        "Node.js",
        "REST- & GraphQL-APIs",
        "Drittanbieter-Integrationen",
        "PostgreSQL",
        "Row-Level Security"
      ]
    },
    {
      "group": "Auslieferung",
      "items": [
        "CI/CD (GitHub Actions)",
        "Docker",
        "Automatisierte Tests (Jest, Playwright, Cypress)",
        "Logging & Monitoring"
      ]
    },
    {
      "group": "Arbeitsweise",
      "items": [
        "Zusammenarbeit mit Fachbereichen",
        "KI-gestützte Entwicklung mit Review"
      ]
    }
  ],
  "experienceTitle": "Berufserfahrung",
  "experience": [
    {
      "period": "01.2024 – heute",
      "title": "Softwareentwickler",
      "place": "Qualitypool GmbH · Baufinanzierung und Finanzdienstleistungen",
      "points": [
        "Selbstauskunft für Baufinanzierungen umgesetzt, von Next.js-Kundenabläufen bis zur automatischen Vorgangsanlage über die Europace-API auf AWS ECS/Fargate, DynamoDB und Cognito.",
        "Cognito-Gruppen für Benutzerrollen vorgeschlagen und durchgesetzt, aufbauend auf der bestehenden Anmeldung. Damit konnte auch der Projektmanager Zugriffsrechte übersichtlich zuweisen.",
        "CDK-verwaltete Services entwickelt und betrieben, darunter geplante Verarbeitung, S3-Dokumentsynchronisation sowie Reporting und Exporte mit Zwei-Faktor-Authentifizierung.",
        "Produktionsanwendungen durch React- und Next.js-Upgrades sowie die schrittweise Migration von Chakra UI auf Mantine modernisiert; Änderungen mit dem Team abgestimmt und über Tests und CI geprüft.",
        "Mobile Apps betreut, erweitert und über App Store Connect und Google Play veröffentlicht; Konflikte zwischen Paketversionen bei Upgrades gelöst.",
        "Für übernommene Projekte die technische Verantwortung von der Anforderung bis zum Betrieb getragen, Lösungen direkt mit den zuständigen Fachbereichen abgestimmt."
      ]
    },
    {
      "period": "02.2022 – 11.2023",
      "title": "Softwareentwickler",
      "place": "InVision AG · Workforce-Management (injixo)",
      "points": [
        "Daten verschiedener ACD-Telefonanlagen unter hoher Eingangslast in injixo integriert, eine Workforce-Management-SaaS mit Tausenden Kunden.",
        "An der Prognose des Anrufvolumens von Contact-Centern mitgearbeitet und JavaScript-Altfunktionen für Internet Explorer in die Cloud-Plattform migriert.",
        "Docebo-LMS integriert, Netzwerk-Zugriffsregeln auf Kontoebene umgesetzt und Messungen der Servicequalität unterstützt."
      ]
    },
    {
      "period": "08.2019 – 02.2022",
      "title": "Ausbildung: Fachinformatiker für Anwendungsentwicklung",
      "place": "InVision AG, Düsseldorf",
      "points": [
        "Als Abschlussprojekt eigenständig eine Premiumfunktion für Forecast-Backtesting für einen zahlenden Kunden entwickelt. Die bestehenden Prognosealgorithmen erarbeitet, die Funktion in das Prognosemodul integriert und über das Feature-Set des Kunden freigeschaltet."
      ]
    }
  ],
  "projectsTitle": "Ausgewählte eigenständige Arbeiten",
  "projects": [
    {
      "period": "Gestartet 03.2026",
      "title": "TrackDemos: Musik-Demos privat teilen",
      "place": "Eigenes Projekt mit KI-Unterstützung · trackdemos.com",
      "url": "https://trackdemos.com",
      "points": [
        "Aus dem eigenen Bedarf als Musiker entwickelt: unfertige Aufnahmen privat teilen. Produktgestaltung und Umsetzung mit KI-Unterstützung.",
        "React Native (Expo), Next.js und PostgreSQL (Supabase); Zugriffsregeln in der Datenbank, Medien über AWS S3 und signierte CloudFront-URLs. Web-Version veröffentlicht; iOS und Android zur Prüfung bei Apple und Google eingereicht (Stand: 09.12.2026)."
      ]
    },
    {
      "period": "Veröffentlicht 11.2026",
      "title": "DIY with AI",
      "place": "diywithai.cekask.in",
      "url": "https://diywithai.cekask.in/de",
      "points": [
        "Veröffentlichte Anleitungen auf Deutsch und Englisch für Menschen ohne technischen Hintergrund: Business-Websites und Abläufe mit bestehenden Tools. Wiederverwendbare Prompts, Prüfschritte und Hinweise auf Datenverarbeitung und rechtliche Risiken."
      ]
    },
    {
      "period": "Kundenprojekte",
      "title": "Websites für zwei Kunden",
      "place": "Erstellung, Betrieb und Suchmaschinenoptimierung",
      "points": [
        "Websites für zwei Kunden erstellt; technische Einrichtung, Hosting, Google-SEO und anschließende Pflege übernommen."
      ]
    }
  ],
  "educationTitle": "Schulbildung & erste Ausbildung",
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
    }
  ],
  "languagesTitle": "Sprachen",
  "languages": [
    "Deutsch (Muttersprache)",
    "Englisch (fließend)",
    "Russisch (fließend)"
  ],
  "photoAlt": "Porträt von Vasili Cekaskin"
};
