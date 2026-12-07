import type { CvText, Fact } from "../types";

/**
 * Der Lebenslauf. Alle Fakten stammen aus Vasilis eigenem Lebenslauf
 * (Downloads, 2026) oder aus seinen Repositories; nichts ist geschätzt.
 * Daten konkret halten (MM.JJJJ) und die englische Fassung synchron halten.
 */

export const facts: Fact[] = [
  { value: "7+ Jahre", label: "Softwareentwicklung seit 08.2019, davon 4+ als Softwareentwickler" },
  { value: "AWS in Produktion", label: "CDK, ECS/Fargate, DynamoDB, Cognito, S3" },
  { value: "iOS & Android", label: "Apps im Job über App Store Connect und Google Play veröffentlicht, dazu eine eigene React-Native-App (Expo)" },
];

export const cv: CvText = {
  eyebrow: "Lebenslauf",
  summaryTitle: "Profil",
  summary: [
    "Ich arbeite als Softwareentwickler mit TypeScript, AWS und React / React Native. Bei Qualitypool entwickle und betreibe ich kundennahe Anwendungen für die Baufinanzierung – von Next.js-Oberflächen bis zu Node.js-Services und CDK-verwalteter Infrastruktur.",
    "Neben der Arbeit habe ich eine iOS- und Android-App mit React Native (Expo) gebaut, einschließlich Datenmodell, Zugriffsregeln, Cloud-Speicher, Abos und TestFlight-Builds. Ich arbeite mit Fachbereichen zusammen und beteilige mich an den Teilen eines Features, die ich gut kenne.",
  ],
  contactTitle: "Kontakt",
  mailSubject: "Ihr Lebenslauf auf cekask.in",
  mailButton: "E-Mail schreiben",
  printButton: "Drucken / als PDF speichern",

  skillsTitle: "Kenntnisse",
  skills: [
    { group: "Sprachen", items: ["TypeScript", "JavaScript", "SQL", "Ruby"] },
    { group: "Web & Mobile", items: ["React", "Next.js", "React Native (Expo)", "iOS- & Android-Releases (App Store Connect, Google Play, EAS, TestFlight)"] },
    { group: "AWS", items: ["CDK", "ECS/Fargate", "S3", "CloudFront", "DynamoDB", "Cognito", "CloudWatch"] },
    { group: "Backend & Daten", items: ["Node.js", "REST- & GraphQL-APIs", "Drittanbieter-Integrationen", "PostgreSQL", "Row-Level Security"] },
    { group: "Auslieferung", items: ["CI/CD (GitHub Actions)", "Docker", "Automatisierte Tests (Jest, Playwright, Cypress)", "Logging & Monitoring", "Anwendungssicherheit"] },
    { group: "Arbeitsweise", items: ["Zusammenarbeit mit Fachbereichen", "KI-gestützte Entwicklung mit Review"] },
  ],

  experienceTitle: "Berufserfahrung",
  experience: [
    {
      period: "01.2024 – heute",
      title: "Softwareentwickler",
      place: "Qualitypool GmbH · Baufinanzierung und Finanzdienstleistungen",
      points: [
        "Eine Selbstauskunft-Anwendung für Baufinanzierungen von Anfang bis Ende umgesetzt: kundennahe Abläufe in Next.js bis zur automatischen Vorgangsanlage in Europace über dessen API, betrieben auf AWS ECS/Fargate mit DynamoDB und Amazon Cognito.",
        "Entwicklung und Betrieb von Services, die mit AWS CDK verwaltet werden: containerisierte Anwendungen, geplante Verarbeitung, S3-Dokumentsynchronisation und ein mit Zwei-Faktor-Authentifizierung gesicherter Reporting- und Export-Service.",
        "Produktivanwendungen modernisiert: React- und Next.js-Upgrades sowie Migration von Chakra UI auf Mantine; automatisierte Tests, CI/CD, Logging und Monitoring verbessert.",
        "Mobile Apps betreut, erweitert und über App Store Connect und den Google Play Store veröffentlicht.",
        "Upgrade-Probleme durch nicht zueinander passende Paketversionen gelöst, damit Upgrades die Apps nicht beschädigen.",
        "Enge Zusammenarbeit mit Fachbereichen, um Anforderungen aus der Finanzbranche in sichere Features, APIs und externe Integrationen umzusetzen.",
      ],
    },
    {
      period: "02.2022 – 11.2023",
      title: "Softwareentwickler",
      place: "InVision AG · Workforce-Management (injixo)",
      points: [
        "Das Docebo-LMS in die Workforce-Management-Plattform injixo integriert und Drittanbieter-Dienste an bestehende Produktabläufe angebunden.",
        "Konfigurierbare Netzwerk-Zugriffsregeln auf Kontoebene umgesetzt und Messungen der Servicequalität unterstützt.",
        "Kundendaten aus vielen verschiedenen ACDs (den Telefonanlagen, die Anrufe im Contact-Center verteilen) in injixo integriert, eine SaaS mit Tausenden Kunden und hoher Last eingehender Daten.",
        "An der injixo-Prognose mitgearbeitet, die das eingehende Anrufvolumen von Contact-Centern vorhersagt.",
        "Altfunktionen in altem JavaScript für den inzwischen eingestellten Internet Explorer erweitert und in die Cloud-Plattform migriert.",
        "In Ausbildung und Beruf in den Teams Integrationen, Prognose und DevOps gearbeitet (jeweils 4–10 Personen).",
      ],
    },
    {
      period: "08.2019 – 02.2022",
      title: "Ausbildung: Fachinformatiker für Anwendungsentwicklung",
      place: "InVision AG, Düsseldorf",
      points: [
        "Gemeinsam mit einem weiteren Auszubildenden die API einer internen Wand-Installation erweitert und an ein externes Beatmaking-Gerät angebunden; dafür Crystal gelernt.",
      ],
    },
  ],

  projectsTitle: "Eigene Projekte",
  projects: [
    {
      period: "03.2026 – heute",
      title: "TrackDemos: Musik-Demos privat teilen, für iOS, Android und das Web",
      place: "Eigenständig gebaut, neben dem Job · trackdemos.com",
      url: "https://trackdemos.com",
      points: [
        "Eine React-Native-Codebasis (Expo) für iOS und Android, dazu eine Next.js-Web-App mit API, auf einem gemeinsamen PostgreSQL-Backend (Supabase).",
        "Autorisierung direkt in der Datenbank mit PostgreSQL Row-Level Security; Schemaänderungen als rückwärtskompatible Migrationen.",
        "Medienspeicher auf AWS S3 hinter signierten CloudFront-URLs, bereitgestellt mit CDK; Anmeldung mit Apple und Google; In-App-Abos.",
        "Automatisierte EAS-Builds nach TestFlight mit GitHub Actions. Arbeit mit KI-Coding-Agenten unter regelbasierten Review- und Prüfschritten.",
      ],
    },
    {
      period: "11.2026 – heute",
      title: "DIY with AI",
      place: "diywithai.cekask.in",
      url: "https://diywithai.cekask.in/de",
      points: [
        "Komplett kostenlose Schritt-für-Schritt-Anleitungen für ein modernes Problem: echte Aufgaben ohne Technik-Erfahrung mit der eigenen KI erledigen, zuerst eine eigene Business-Website. Next.js, Deutsch und Englisch.",
      ],
    },
  ],

  // Die Ausbildung (08.2019 – 02.2022) steht unter Berufserfahrung.
  educationTitle: "Schulbildung & erste Ausbildung",
  education: [
    {
      period: "08.2018 – 08.2019",
      title: "Fachabitur",
      place: "Franz-Jürgens-Berufskolleg, Düsseldorf",
      points: [],
    },
    {
      period: "08.2015 – 04.2018",
      title: "Ausbildung zum Industriemechaniker",
      place: "BKS GmbH, Velbert",
      points: [],
    },
  ],

  languagesTitle: "Sprachen",
  languages: ["Deutsch (Muttersprache)", "Englisch (fließend)", "Russisch (fließend)"],
  photoAlt: "Porträt von Vasili Cekaskin",
};
