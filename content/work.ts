import type { Locale } from "@/i18n/config";

/**
 * The home page: how Vasili works inside a team.
 *
 * Every statement comes from his CV or from his own answers (2026-12-07):
 * testing (tests in the same PR, E2E for critical flows, CI blocks merge,
 * test cases agreed upfront), teamwork (reviews both ways, pairing, write-up
 * before big changes, Scrum/Kanban rituals), production (staged rollout,
 * on-call/incidents, monitoring he set up, safe migrations) and the three
 * stories; tools: Jest, Playwright, Cypress; small team (2–4 engineers, size
 * deliberately not stated exactly); migration covered several apps. Don't add numbers, tool names or results that aren't confirmed.
 */

export type Practice = { id: string; title: string; principle: string; points: string[] };
export type Story = { id: string; tag: string; title: string; situation: string; actions: string[]; result: string; resultLabel: string; stack?: string[] };
export type Project = { title: string; meta: string; text: string; url?: string };

export type WorkText = {
  eyebrow: string;
  title: string;
  lead: string;
  emailCta: string;
  cvCta: string;
  facts: string[];
  practicesTitle: string;
  practicesIntro: string;
  practices: Practice[];
  storiesTitle: string;
  storiesIntro: string;
  situationLabel: string;
  actionsLabel: string;
  stories: Story[];
  ossQuestion: string;
  ossAnswer: string[];
  soloTitle: string;
  soloIntro: string;
  projects: Project[];
  aiTitle: string;
  aiText: string[];
  aiCta: string;
  aiUrl: string;
  aboutTitle: string;
  aboutText: string;
  contactTitle: string;
  contactText: string;
  availability: string;
};

const en: WorkText = {
  eyebrow: "Software engineer · Ratingen, Germany",
  title: "Vasili Cekaskin",
  lead: "I build and run web applications and AWS services in a small product team at Qualitypool. This page shows how I work with a team: how I test, review, ship and look after what we release.",
  emailCta: "Email me",
  cvCta: "Read my CV",
  facts: ["Building software since 2019", "Team experience at Qualitypool and InVision", "TypeScript · AWS · React / React Native"],

  practicesTitle: "How I work in a team",
  practicesIntro: "I’ve built these habits in a small team at Qualitypool and in the integrations, forecast and DevOps teams at InVision, with 4 to 10 people each. They are what I actually do day to day, not a wish list.",
  practices: [
    {
      id: "testing",
      title: "Testing",
      principle: "A change is done when it is tested, not when it compiles.",
      points: [
        "Before building, I agree the acceptance criteria and test cases with the product owner, QA or the business side.",
        "Tests (Jest) ship in the same pull request as the feature, so reviewers see the behaviour and the proof together.",
        "End-to-end tests with Playwright and Cypress cover the critical customer flows, such as the mortgage self-disclosure.",
        "CI blocks the merge until tests, linting and type checks pass. Nobody has to remember to run them.",
      ],
    },
    {
      id: "reviews",
      title: "Reviews and decisions",
      principle: "Decisions the team has to live with are made with the team.",
      points: [
        "I review my colleagues’ pull requests and ask for reviews on mine. I keep pull requests small enough to review properly.",
        "Before a bigger change, such as a UI library migration, I write a short proposal and discuss it with the team.",
        "I pair on hard problems, on tricky bugs and when someone new joins.",
        "I take part in refinement, estimation, planning and retros, and help split work into tickets that can ship on their own.",
      ],
    },
    {
      id: "production",
      title: "Shipping and running it",
      principle: "We own what we release, also after the release.",
      points: [
        "Changes go through a staging environment first and, where it helps, out behind feature flags or in steps.",
        "I set up logging, dashboards and alarms so the team sees problems before customers report them.",
        "I handle production incidents and help with the follow-up, so the same problem doesn’t come back.",
        "Migrations run step by step, so production keeps working while they are in progress.",
        "I release our mobile apps through App Store Connect and the Google Play Store, and fix upgrade issues caused by mismatched package versions.",
      ],
    },
    {
      id: "business",
      title: "Working with the business",
      principle: "Understand the process before changing the software.",
      points: [
        "I work directly with business stakeholders and turn financial-services requirements into secure features, APIs and external integrations.",
        "I ask how the work happens today and who uses it before I propose a solution.",
        "When a requirement is unclear, I check back before building rather than guessing.",
      ],
    },
  ],

  storiesTitle: "Team stories",
  storiesIntro: "Four examples of how this looks in real projects.",
  situationLabel: "Situation",
  actionsLabel: "What I did with the team",
  stories: [
    {
      id: "europace",
      tag: "Qualitypool · Financial services",
      title: "Mortgage self-disclosure with automatic case creation",
      situation: "Customers needed to submit their details for a mortgage application online, and the data had to arrive as a case in Europace, the partner platform the business already works in.",
      actions: [
        "Clarified the process with business stakeholders and agreed acceptance criteria before building.",
        "Built the customer flow in Next.js and the services behind it on AWS ECS/Fargate with DynamoDB and Cognito, connected to the Europace API.",
        "Covered the customer flow with end-to-end tests and released it through staging.",
      ],
      resultLabel: "Result",
      result: "Delivered: a customer flow with automatic case creation in Europace, running on AWS infrastructure I help operate.",
      stack: ["Next.js", "Node.js", "Europace API", "AWS ECS/Fargate", "DynamoDB", "Cognito"],
    },
    {
      id: "migration",
      tag: "Qualitypool · Modernization",
      title: "Upgrading production apps while the team keeps shipping",
      situation: "Several production applications needed React and Next.js upgrades and a move from Chakra UI to Mantine. Feature work couldn’t stop for it.",
      actions: [
        "Wrote up the approach and agreed it with the team before starting.",
        "Migrated step by step in small, reviewable pull requests, so production kept working throughout.",
        "Relied on tests and CI checks to catch regressions at every step.",
      ],
      resultLabel: "Result",
      result: "Applications upgraded and migrated to Mantine. Along the way, automated testing, CI/CD, logging and monitoring improved.",
      stack: ["React", "Next.js", "Mantine", "Jest", "CI/CD"],
    },
    {
      id: "injixo",
      tag: "InVision · Workforce-management SaaS (injixo)",
      title: "Contact-center data at scale, from intake to forecast",
      situation: "injixo is a workforce-management SaaS for contact centers with thousands of customers. It takes in a heavy, constant stream of data from many different ACDs, the phone systems that route calls, and forecasts how many calls each contact center will get.",
      actions: [
        "In the integrations team, brought customer data from many different ACD systems into the platform under heavy incoming load.",
        "In the forecast team, worked on the forecast that predicts incoming call volume.",
        "Extended and migrated legacy functionality written in old JavaScript for the deprecated Internet Explorer into the cloud-based platform.",
        "Then worked in the DevOps team, and integrated the Docebo LMS and configurable network access controls into the product.",
      ],
      resultLabel: "What it gave me",
      result: "I know the product end to end, from data intake through forecasting to operations, and I’m used to working in teams of 4 to 10 people with changing methods and people.",
    },
    {
      id: "onboarding",
      tag: "Qualitypool & InVision · Team",
      title: "Helping others get productive",
      situation: "New colleagues and apprentices join a codebase with many integrations, which is hard to learn from the code alone.",
      actions: [
        "Pair with them on real tickets instead of handing over documentation only.",
        "Explain how the parts connect, from the interface through the APIs to the infrastructure.",
        "Give reviews that explain the why, not only the what.",
      ],
      resultLabel: "Where it started",
      result: "In my own apprenticeship I extended an API for an internal wall installation together with another apprentice. Learning side by side is how I learned, and how I like to help.",
    },
  ],

  ossQuestion: "Why no big open-source projects?",
  ossAnswer: [
    "I focus on practical solutions. When I work out how to solve a problem myself, I usually find that the right solution already exists – a proven library, a managed service or a documented pattern.",
    "So I use that instead of building my own. It usually works very well: the team gets a reliable result sooner and has less custom code to maintain.",
  ],
  soloTitle: "On my own",
  soloIntro: "Next to my job I build products alone. Without a team I still set up the checks a team would give me: rule-based checks before every merge, reviewed database migrations and a separate security review for sensitive changes.",
  projects: [
    {
      title: "TrackDemos",
      meta: "03.2026 – present · iOS, Android, web",
      url: "https://trackdemos.com",
      text: "A privacy-first app for sharing music demos. One React Native (Expo) codebase for iOS and Android plus a Next.js web app, on a shared PostgreSQL backend with row-level security, AWS S3/CloudFront media and automated TestFlight builds.",
    },
    {
      title: "DIY with AI",
      meta: "11.2026 – present · Completely free · German and English",
      text: "Completely free guides for a modern problem: AI can now do the technical work behind a business website, legal texts or being found on Google, but without a tech background it’s hard to know where to start. The guides take people there step by step, with their own AI, their own accounts and no agency bill.",
      url: "https://diywithai.cekask.in/en",
    },
  ],

  aiTitle: "How I approach AI",
  aiText: [
    "I build with AI agents every day, and I have strong opinions about it: structure comes before speed, feature tests are coming back, and the new engineering job is the infrastructure that shows how well an application does its task.",
    "I wrote them down as six theses, each with the people who agree, the people who don’t, the data on both sides and an open question. It’s written to be argued with.",
  ],
  aiCta: "Read “How I approach AI”",
  aiUrl: "https://howiuseai.cekask.in/en",
  aboutTitle: "About me",
  aboutText: "I trained as an industrial mechanic before I moved into software through an apprenticeship at InVision. I still like understanding how all the parts fit together, and I like doing that with the people who build and use them.",
  contactTitle: "Let’s talk",
  contactText: "I’m open to software engineering roles, especially with TypeScript, AWS or React Native. Tell me what your team is working on.",
  availability: "Open to a new role · Remote or hybrid · Düsseldorf area",
};

const de: WorkText = {
  eyebrow: "Softwareentwickler · Ratingen",
  title: "Vasili Cekaskin",
  lead: "Ich entwickle und betreibe Webanwendungen und AWS-Services in einem kleinen Produktteam bei Qualitypool. Diese Seite zeigt, wie ich im Team arbeite: wie ich teste, reviewe, ausliefere und mich um das kümmere, was wir veröffentlichen.",
  emailCta: "E-Mail schreiben",
  cvCta: "Lebenslauf ansehen",
  facts: ["Softwareentwicklung seit 2019", "Teamerfahrung bei Qualitypool und InVision", "TypeScript · AWS · React / React Native"],

  practicesTitle: "So arbeite ich im Team",
  practicesIntro: "Diese Gewohnheiten habe ich in einem kleinen Team bei Qualitypool und in den Teams Integrationen, Prognose und DevOps bei InVision mit jeweils 4 bis 10 Personen aufgebaut. Das ist, was ich im Alltag wirklich tue, keine Wunschliste.",
  practices: [
    {
      id: "testing",
      title: "Testen",
      principle: "Eine Änderung ist fertig, wenn sie getestet ist, nicht wenn sie kompiliert.",
      points: [
        "Vor dem Bauen stimme ich Akzeptanzkriterien und Testfälle mit Product Owner, QA oder Fachbereich ab.",
        "Tests (Jest) kommen im selben Pull Request wie das Feature. So sehen Reviewer Verhalten und Nachweis zusammen.",
        "End-to-End-Tests mit Playwright und Cypress decken die kritischen Kundenprozesse ab, etwa die Selbstauskunft in der Baufinanzierung.",
        "Die CI blockiert den Merge, bis Tests, Linting und Typprüfung grün sind. Niemand muss daran denken, sie auszuführen.",
      ],
    },
    {
      id: "reviews",
      title: "Reviews und Entscheidungen",
      principle: "Entscheidungen, mit denen das Team leben muss, trifft das Team.",
      points: [
        "Ich reviewe die Pull Requests meiner Kolleg:innen und lasse meine reviewen. Meine Pull Requests halte ich klein genug für ein echtes Review.",
        "Vor größeren Änderungen, etwa einer UI-Library-Migration, schreibe ich einen kurzen Vorschlag und bespreche ihn mit dem Team.",
        "Bei schwierigen Problemen, kniffligen Bugs und beim Einarbeiten neuer Kolleg:innen arbeite ich im Pair.",
        "Ich bringe mich in Refinement, Schätzung, Planung und Retros ein und helfe, Arbeit in Tickets zu schneiden, die einzeln live gehen können.",
      ],
    },
    {
      id: "production",
      title: "Ausliefern und betreiben",
      principle: "Was wir veröffentlichen, gehört uns – auch nach dem Release.",
      points: [
        "Änderungen laufen zuerst über eine Staging-Umgebung und gehen, wo es hilft, hinter Feature-Flags oder schrittweise live.",
        "Ich richte Logging, Dashboards und Alarme ein, damit das Team Probleme sieht, bevor Kund:innen sie melden.",
        "Ich kümmere mich um Produktionsvorfälle und helfe bei der Nachbereitung, damit dasselbe Problem nicht wiederkommt.",
        "Migrationen laufen Schritt für Schritt, sodass die Produktion währenddessen weiter funktioniert.",
        "Ich veröffentliche unsere mobilen Apps über App Store Connect und den Google Play Store und löse Upgrade-Probleme durch nicht zueinander passende Paketversionen.",
      ],
    },
    {
      id: "business",
      title: "Zusammenarbeit mit dem Fachbereich",
      principle: "Erst den Ablauf verstehen, dann die Software ändern.",
      points: [
        "Ich arbeite direkt mit dem Fachbereich und setze Anforderungen aus der Finanzbranche in sichere Features, APIs und externe Integrationen um.",
        "Bevor ich eine Lösung vorschlage, frage ich, wie die Arbeit heute abläuft und wer sie nutzt.",
        "Wenn eine Anforderung unklar ist, frage ich nach, statt zu raten.",
      ],
    },
  ],

  storiesTitle: "Beispiele aus dem Team",
  storiesIntro: "Vier Beispiele, wie das in echten Projekten aussieht.",
  situationLabel: "Ausgangslage",
  actionsLabel: "Was ich mit dem Team gemacht habe",
  stories: [
    {
      id: "europace",
      tag: "Qualitypool · Finanzdienstleistungen",
      title: "Selbstauskunft mit automatischer Vorgangsanlage",
      situation: "Kund:innen sollten ihre Angaben für eine Baufinanzierung online einreichen, und die Daten mussten als Vorgang in Europace ankommen, der Partnerplattform, mit der der Fachbereich bereits arbeitet.",
      actions: [
        "Den Ablauf mit dem Fachbereich geklärt und Akzeptanzkriterien vor dem Bauen abgestimmt.",
        "Den Kundenprozess in Next.js gebaut, die Services dahinter auf AWS ECS/Fargate mit DynamoDB und Cognito, angebunden an die Europace-API.",
        "Den Kundenprozess mit End-to-End-Tests abgesichert und über Staging ausgeliefert.",
      ],
      resultLabel: "Ergebnis",
      result: "Umgesetzt: ein Kundenprozess mit automatischer Vorgangsanlage in Europace, betrieben auf AWS-Infrastruktur, die ich mitbetreue.",
      stack: ["Next.js", "Node.js", "Europace-API", "AWS ECS/Fargate", "DynamoDB", "Cognito"],
    },
    {
      id: "migration",
      tag: "Qualitypool · Modernisierung",
      title: "Produktionsanwendungen modernisieren, während das Team weiter ausliefert",
      situation: "Mehrere Produktionsanwendungen brauchten React- und Next.js-Upgrades und einen Wechsel von Chakra UI zu Mantine. Die Feature-Arbeit durfte dafür nicht stehen bleiben.",
      actions: [
        "Das Vorgehen aufgeschrieben und vor dem Start mit dem Team abgestimmt.",
        "Schritt für Schritt in kleinen, reviewbaren Pull Requests migriert, sodass die Produktion durchgehend lief.",
        "Tests und CI-Prüfungen haben bei jedem Schritt Regressionen abgefangen.",
      ],
      resultLabel: "Ergebnis",
      result: "Anwendungen aktualisiert und auf Mantine umgestellt. Nebenbei wurden automatisierte Tests, CI/CD, Logging und Monitoring verbessert.",
      stack: ["React", "Next.js", "Mantine", "Jest", "CI/CD"],
    },
    {
      id: "injixo",
      tag: "InVision · Workforce-Management-SaaS (injixo)",
      title: "Contact-Center-Daten im großen Maßstab, von der Anbindung bis zur Prognose",
      situation: "injixo ist eine Workforce-Management-SaaS für Contact-Center mit Tausenden Kunden. Sie verarbeitet einen hohen, ständigen Datenstrom aus vielen verschiedenen ACDs – den Telefonanlagen, die Anrufe verteilen – und sagt vorher, wie viele Anrufe jedes Contact-Center bekommt.",
      actions: [
        "Im Integrationsteam Kundendaten aus vielen verschiedenen ACD-Systemen unter hoher Last in die Plattform gebracht.",
        "Im Prognoseteam an der Vorhersage des eingehenden Anrufvolumens mitgearbeitet.",
        "Altfunktionen in altem JavaScript für den eingestellten Internet Explorer erweitert und in die Cloud-Plattform migriert.",
        "Danach im DevOps-Team gearbeitet sowie das Docebo-LMS und konfigurierbare Netzwerk-Zugriffsregeln ins Produkt integriert.",
      ],
      resultLabel: "Was es mir gebracht hat",
      result: "Ich kenne das Produkt von Ende zu Ende – von der Datenanbindung über die Prognose bis zum Betrieb – und bin es gewohnt, in Teams von 4 bis 10 Personen mit wechselnden Methoden und Menschen zu arbeiten.",
    },
    {
      id: "onboarding",
      tag: "Qualitypool & InVision · Team",
      title: "Anderen helfen, schnell produktiv zu werden",
      situation: "Neue Kolleg:innen und Azubis kommen in eine Codebasis mit vielen Integrationen. Allein aus dem Code lernt man die schwer.",
      actions: [
        "Mit ihnen im Pair an echten Tickets arbeiten, statt nur Doku zu übergeben.",
        "Erklären, wie die Teile zusammenhängen – von der Oberfläche über die APIs bis zur Infrastruktur.",
        "Reviews geben, die das Warum erklären, nicht nur das Was.",
      ],
      resultLabel: "Wo es angefangen hat",
      result: "In meiner eigenen Ausbildung habe ich zusammen mit einem anderen Azubi eine API für eine interne Wall-Installation erweitert. So habe ich gelernt – und so helfe ich gern.",
    },
  ],

  ossQuestion: "Warum keine großen Open-Source-Projekte?",
  ossAnswer: [
    "Ich konzentriere mich auf praktische Lösungen. Wenn ich mir erarbeite, wie sich ein Problem lösen lässt, stelle ich meistens fest, dass es die richtige Lösung schon gibt – eine bewährte Bibliothek, einen verwalteten Service oder ein dokumentiertes Muster.",
    "Die nutze ich dann, statt etwas Eigenes zu bauen. Das funktioniert in der Regel sehr gut: Das Team kommt schneller zu einem verlässlichen Ergebnis und muss weniger eigenen Code pflegen.",
  ],
  soloTitle: "Eigene Projekte",
  soloIntro: "Neben dem Job baue ich Produkte allein. Auch ohne Team richte ich die Prüfungen ein, die ein Team mir geben würde: regelbasierte Prüfungen vor jedem Merge, reviewte Datenbank-Migrationen und ein separates Security-Review für sensible Änderungen.",
  projects: [
    {
      title: "TrackDemos",
      meta: "03.2026 – heute · iOS, Android, Web",
      url: "https://trackdemos.com",
      text: "Eine App, mit der Musiker:innen Demos privat teilen. Eine React-Native-Codebasis (Expo) für iOS und Android plus eine Next.js-Web-App, auf einem gemeinsamen PostgreSQL-Backend mit Row-Level Security, Medien über AWS S3/CloudFront und automatisierten TestFlight-Builds.",
    },
    {
      title: "DIY with AI",
      meta: "11.2026 – heute · Komplett kostenlos · Deutsch und Englisch",
      text: "Komplett kostenlose Anleitungen für ein modernes Problem: KI kann heute die Technik hinter einer Business-Website, den Rechtstexten oder dem Gefundenwerden bei Google übernehmen – aber ohne Technik-Hintergrund weiß kaum jemand, wo man anfängt. Die Anleitungen führen Schritt für Schritt dorthin, mit der eigenen KI, den eigenen Konten und ohne Agenturrechnung.",
      url: "https://diywithai.cekask.in/de",
    },
  ],

  aiTitle: "Wie ich mit KI arbeite",
  aiText: [
    "Ich baue jeden Tag mit KI-Agenten und habe dazu klare Meinungen: Struktur kommt vor Tempo, Feature-Tests kommen zurück, und der neue Job in der Entwicklung ist die Infrastruktur, die zeigt, wie gut eine Anwendung ihre Aufgabe erfüllt.",
    "Ich habe sie als sechs Thesen aufgeschrieben – jeweils mit den Stimmen dafür und dagegen, den Daten auf beiden Seiten und einer offenen Frage. Geschrieben, um darüber zu streiten.",
  ],
  aiCta: "„Wie ich mit KI arbeite“ lesen",
  aiUrl: "https://howiuseai.cekask.in/de",
  aboutTitle: "Über mich",
  aboutText: "Bevor ich über eine Ausbildung bei InVision in die Softwareentwicklung gewechselt bin, habe ich Industriemechaniker gelernt. Mich interessiert bis heute, wie alle Teile zusammenspielen – am liebsten gemeinsam mit den Menschen, die sie bauen und nutzen.",
  contactTitle: "Lass uns sprechen",
  contactText: "Ich bin offen für neue Rollen in der Softwareentwicklung, besonders mit TypeScript, AWS oder React Native. Erzähl mir gern, woran dein Team arbeitet.",
  availability: "Offen für eine neue Stelle · Remote oder hybrid · Raum Düsseldorf",
};

export const work: Record<Locale, WorkText> = { en, de };
