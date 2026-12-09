import type { Locale } from "@/i18n/config";

/** Portfolio evidence from Vasili's CV and confirmed project descriptions.
 * Do not invent dates, outcomes, adoption figures, or release status.
 */

export type Practice = { id: string; title: string; principle: string; points: string[] };
export type Story = { id: string; tag: string; title: string; situation: string; actions: string[]; result: string; resultLabel: string; stack?: string[] };
export type Project = { title: string; meta: string; text: string; details: string[]; url?: string };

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

export const work: Record<Locale, WorkText> = {
  "en": {
    "eyebrow": "Software engineer · Ratingen, Germany",
    "title": "Vasili Cekaskin",
    "lead": "At Qualitypool, I build and operate customer applications for financial services. I take ownership from requirements through operation and work directly with business stakeholders. Selected independent work also shows my experience with products and practical uses of AI.",
    "emailCta": "Email me",
    "cvCta": "Read my CV",
    "facts": [
      "Building software since 2019, including my apprenticeship",
      "Team experience at Qualitypool and InVision",
      "TypeScript · AWS · React / React Native"
    ],
    "practicesTitle": "How I work in a team",
    "practicesIntro": "Working practices from my teams at Qualitypool and InVision.",
    "practices": [
      {
        "id": "testing",
        "title": "Testing",
        "principle": "A change is done when it is tested, not when it compiles.",
        "points": [
          "Before building, I agree the acceptance criteria and test cases with the product owner, QA or the business side.",
          "Tests (Jest) ship in the same pull request as the feature, so reviewers see the behaviour and the proof together.",
          "End-to-end tests with Playwright and Cypress cover the critical customer flows, such as the mortgage self-disclosure.",
          "CI blocks the merge until tests, linting and type checks pass. Nobody has to remember to run them."
        ]
      },
      {
        "id": "reviews",
        "title": "Reviews and decisions",
        "principle": "Decisions the team has to live with are made with the team.",
        "points": [
          "I review my colleagues’ pull requests and ask for reviews on mine. I keep pull requests small enough to review properly.",
          "Before a bigger change, such as a UI library migration, I write a short proposal and discuss it with the team.",
          "I pair on hard problems, on tricky bugs and when someone new joins.",
          "I take part in refinement, estimation, planning and retros, and help split work into tickets that can ship on their own."
        ]
      },
      {
        "id": "production",
        "title": "Shipping and running it",
        "principle": "We own what we release, also after the release.",
        "points": [
          "Changes go through a staging environment first and, where it helps, out behind feature flags or in steps.",
          "I set up logging, dashboards and alarms so the team sees problems before customers report them.",
          "I handle production incidents and help with the follow-up, so the same problem doesn’t come back.",
          "Migrations run step by step, so production keeps working while they are in progress.",
          "I release our mobile apps through App Store Connect and the Google Play Store, and fix upgrade issues caused by mismatched package versions."
        ]
      },
      {
        "id": "business",
        "title": "Working with the business",
        "principle": "Understand the process before changing the software.",
        "points": [
          "I take technical ownership of the projects I pick up, working directly with the responsible business stakeholders from requirements through operation.",
          "I ask how the work happens today and who uses it before I propose a solution.",
          "When a requirement is unclear, I check back before building rather than guessing."
        ]
      }
    ],
    "storiesTitle": "Team stories",
    "storiesIntro": "Five examples from project work.",
    "situationLabel": "Situation",
    "actionsLabel": "What I did with the team",
    "stories": [
      {
        "id": "europace",
        "tag": "Qualitypool · Financial services",
        "title": "Mortgage self-disclosure with automatic case creation",
        "situation": "Customers needed to submit their details for a mortgage application online, and the data had to arrive as a case in Europace, the partner platform the business already works in.",
        "actions": [
          "Clarified the process with business stakeholders and agreed acceptance criteria before building.",
          "Built the customer flow in Next.js and the services behind it on AWS ECS/Fargate with DynamoDB and Cognito, connected to the Europace API.",
          "Covered the customer flow with end-to-end tests and released it through staging."
        ],
        "resultLabel": "Result",
        "result": "Delivered: a customer flow with automatic case creation in Europace, running on AWS infrastructure I help operate.",
        "stack": [
          "Next.js",
          "Node.js",
          "Europace API",
          "AWS ECS/Fargate",
          "DynamoDB",
          "Cognito"
        ]
      },
      {
        "id": "cognito-roles",
        "tag": "Qualitypool · Authorization",
        "title": "Using existing Cognito groups for user roles",
        "situation": "The main platform needed multiple user types. Cognito was already in use; the team considered options including a separate service or the production database for authorization.",
        "actions": [
          "I proposed Cognito groups and explained why they fitted these requirements and our existing setup.",
          "I drove the decision with day-to-day administration in mind, including how the project manager could assign access to users."
        ],
        "resultLabel": "Result",
        "result": "The solution was implemented using Cognito groups. User access was easy to oversee, and the project manager could assign permissions directly. A separate authorization service was unnecessary for this requirement.",
        "stack": [
          "Amazon Cognito"
        ]
      },
      {
        "id": "migration",
        "tag": "Qualitypool · Modernization",
        "title": "Upgrading production apps while the team keeps shipping",
        "situation": "Several production applications needed React and Next.js upgrades and a move from Chakra UI to Mantine. Feature work couldn’t stop for it.",
        "actions": [
          "Wrote up the approach and agreed it with the team before starting.",
          "Migrated step by step in small, reviewable pull requests, so production kept working throughout.",
          "Relied on tests and CI checks to catch regressions at every step."
        ],
        "resultLabel": "Result",
        "result": "Applications upgraded and migrated to Mantine. Along the way, automated testing, CI/CD, logging and monitoring improved.",
        "stack": [
          "React",
          "Next.js",
          "Mantine",
          "Jest",
          "CI/CD"
        ]
      },
      {
        "id": "injixo",
        "tag": "InVision · Workforce-management SaaS (injixo)",
        "title": "Contact-center data at scale, from intake to forecast",
        "situation": "injixo is a workforce-management SaaS for contact centers with thousands of customers. It takes in a heavy, constant stream of data from many different ACDs, the phone systems that route calls, and forecasts how many calls each contact center will get.",
        "actions": [
          "In the integrations team, brought customer data from many different ACD systems into the platform under heavy incoming load.",
          "In the forecast team, worked on the forecast that predicts incoming call volume.",
          "Extended and migrated legacy functionality written in old JavaScript for the deprecated Internet Explorer into the cloud-based platform.",
          "Then worked in the DevOps team, and integrated the Docebo LMS and configurable network access controls into the product."
        ],
        "resultLabel": "What it gave me",
        "result": "I know the product end to end, from data intake through forecasting to operations, and I’m used to working in teams of 4 to 10 people with changing methods and people."
      },
      {
        "id": "onboarding",
        "tag": "Qualitypool & InVision · Team",
        "title": "Helping others get productive",
        "situation": "New colleagues and apprentices join a codebase with many integrations, which is hard to learn from the code alone.",
        "actions": [
          "Pair with them on real tickets instead of handing over documentation only.",
          "Explain how the parts connect, from the interface through the APIs to the infrastructure.",
          "Give reviews that explain the why, not only the what."
        ],
        "resultLabel": "Where it started",
        "result": "In my own apprenticeship I extended an API for an internal wall installation together with another apprentice. Learning side by side is how I learned, and how I like to help."
      }
    ],
    "ossQuestion": "Experiments that shaped my work",
    "ossAnswer": [
      "My early experiments with generative AI included a blog-post generator and a tool for creating and testing SQL exercises for IHK exam preparation.",
      "I experimented with generating complete websites using ChatGPT and built an Electron app to make it easier to create customer web presences for receiving enquiries online.",
      "At my company at the time, I also proposed using AI with defined rules to identify anti-patterns in new pull requests. This was a proposal, not an adopted system."
    ],
    "soloTitle": "Selected independent work",
    "soloIntro": "I develop this work in my own time. My professional role takes priority. These examples show results and experience from product development, guides and customer websites.",
    "projects": [
      {
        "title": "TrackDemos",
        "meta": "Since 03.2026 · Web live · iOS and Android in store review",
        "url": "https://trackdemos.com",
        "text": "I make music myself and wanted a way to share unfinished recordings privately. That led to TrackDemos, developed with AI assistance.",
        "details": [
          "My contribution: the product idea, workflows, and responsibility for implementation across the web app, mobile apps and backend.",
          "Implementation: React Native (Expo), Next.js and PostgreSQL (Supabase). Database rules control access; signed CloudFront URLs deliver media.",
          "As of 9 December 2026: the web version is fully published. The iOS and Android versions are currently under review by Apple and Google."
        ]
      },
      {
        "title": "DIY with AI",
        "meta": "11.2026 · Published guides · German and English",
        "url": "https://diywithai.cekask.in/en",
        "text": "AI is powerful. Making it useful requires clear steps and ways to check the result. My free guides start with a business website and progress to workflows involving enquiries, bookings and existing tools.",
        "details": [
          "My contribution: learning journeys, tasks, reusable prompts and review steps for people without a technical background, implemented with AI assistance.",
          "Design decision: the guides work with people’s own accounts and existing tools. Advanced workflows are deliberately more general so users can adapt them to different systems.",
          "Oversight: data handling and publishing steps flag potential legal risks and situations requiring qualified advice. The guides do not replace legal advice."
        ]
      },
      {
        "title": "Websites for two customers",
        "meta": "Customer projects · Development and subsequent maintenance",
        "text": "I built websites and their supporting technical setup for two customers. The work includes hosting, Google SEO and subsequent maintenance.",
        "details": [
          "My contribution: taking care of the websites and their operation together, from initial setup through later changes.",
          "Focus: maintaining useful web presences over time and helping people find them through Google Search."
        ]
      }
    ],
    "aiTitle": "How I approach AI",
    "aiText": [
      "I use AI extensively for implementation, research, design exploration and drafting, including this website and my CV. It allows me to explore and build more.",
      "I define the problem, make decisions and check results. I take responsibility for what I publish. In development, that includes tests, reviews and checking access rules."
    ],
    "aiCta": "Read “How I approach AI”",
    "aiUrl": "https://howiuseai.cekask.in/en",
    "aboutTitle": "About me",
    "aboutText": "I trained as an industrial mechanic before moving into software through an apprenticeship at InVision. I also make music. What motivates me is using technology to build something people can actually use.",
    "contactTitle": "Let’s talk",
    "contactText": "I’m open to software engineering roles, especially with TypeScript, AWS or React Native. Tell me what your team is working on.",
    "availability": "Open to a new role · Remote or hybrid · Düsseldorf area"
  },
  "de": {
    "eyebrow": "Softwareentwickler · Ratingen",
    "title": "Vasili Cekaskin",
    "lead": "Bei Qualitypool entwickle und betreibe ich Kundenanwendungen für die Finanzbranche. Ich übernehme Verantwortung von der Anforderung bis zum Betrieb und arbeite direkt mit den Fachbereichen zusammen. Ausgewählte eigene Arbeiten zeigen außerdem meine Erfahrung mit Produkten und praktischen KI-Anwendungen.",
    "emailCta": "E-Mail schreiben",
    "cvCta": "Lebenslauf ansehen",
    "facts": [
      "Softwareentwicklung seit 2019, einschließlich Ausbildung",
      "Teamerfahrung bei Qualitypool und InVision",
      "TypeScript · AWS · React / React Native"
    ],
    "practicesTitle": "So arbeite ich im Team",
    "practicesIntro": "Arbeitsweisen aus meinen Teams bei Qualitypool und InVision.",
    "practices": [
      {
        "id": "testing",
        "title": "Testen",
        "principle": "Eine Änderung ist fertig, wenn sie getestet ist, nicht wenn sie kompiliert.",
        "points": [
          "Vor dem Bauen stimme ich Akzeptanzkriterien und Testfälle mit Product Owner, QA oder Fachbereich ab.",
          "Tests (Jest) kommen im selben Pull Request wie das Feature. So sehen Reviewer Verhalten und Nachweis zusammen.",
          "End-to-End-Tests mit Playwright und Cypress decken die kritischen Kundenprozesse ab, etwa die Selbstauskunft in der Baufinanzierung.",
          "Die CI blockiert den Merge, bis Tests, Linting und Typprüfung grün sind. Niemand muss daran denken, sie auszuführen."
        ]
      },
      {
        "id": "reviews",
        "title": "Reviews und Entscheidungen",
        "principle": "Entscheidungen, mit denen das Team leben muss, trifft das Team.",
        "points": [
          "Ich reviewe die Pull Requests meiner Kolleg:innen und lasse meine reviewen. Meine Pull Requests halte ich klein genug für ein echtes Review.",
          "Vor größeren Änderungen, etwa einer UI-Library-Migration, schreibe ich einen kurzen Vorschlag und bespreche ihn mit dem Team.",
          "Bei schwierigen Problemen, kniffligen Bugs und beim Einarbeiten neuer Kolleg:innen arbeite ich im Pair.",
          "Ich bringe mich in Refinement, Schätzung, Planung und Retros ein und helfe, Arbeit in Tickets zu schneiden, die einzeln live gehen können."
        ]
      },
      {
        "id": "production",
        "title": "Ausliefern und betreiben",
        "principle": "Was wir veröffentlichen, gehört uns – auch nach dem Release.",
        "points": [
          "Änderungen laufen zuerst über eine Staging-Umgebung und gehen, wo es hilft, hinter Feature-Flags oder schrittweise live.",
          "Ich richte Logging, Dashboards und Alarme ein, damit das Team Probleme sieht, bevor Kund:innen sie melden.",
          "Ich kümmere mich um Produktionsvorfälle und helfe bei der Nachbereitung, damit dasselbe Problem nicht wiederkommt.",
          "Migrationen laufen Schritt für Schritt, sodass die Produktion währenddessen weiter funktioniert.",
          "Ich veröffentliche unsere mobilen Apps über App Store Connect und den Google Play Store und löse Upgrade-Probleme durch nicht zueinander passende Paketversionen."
        ]
      },
      {
        "id": "business",
        "title": "Zusammenarbeit mit dem Fachbereich",
        "principle": "Erst den Ablauf verstehen, dann die Software ändern.",
        "points": [
          "Für die Projekte, die ich übernehme, trage ich die technische Verantwortung. Ich stimme mich direkt mit den zuständigen Fachbereichen ab und begleite die Lösung von der Anforderung bis zum Betrieb.",
          "Bevor ich eine Lösung vorschlage, frage ich, wie die Arbeit heute abläuft und wer sie nutzt.",
          "Wenn eine Anforderung unklar ist, frage ich nach, statt zu raten."
        ]
      }
    ],
    "storiesTitle": "Beispiele aus dem Team",
    "storiesIntro": "Fünf Beispiele aus der Projektarbeit.",
    "situationLabel": "Ausgangslage",
    "actionsLabel": "Was ich mit dem Team gemacht habe",
    "stories": [
      {
        "id": "europace",
        "tag": "Qualitypool · Finanzdienstleistungen",
        "title": "Selbstauskunft mit automatischer Vorgangsanlage",
        "situation": "Kund:innen sollten ihre Angaben für eine Baufinanzierung online einreichen, und die Daten mussten als Vorgang in Europace ankommen, der Partnerplattform, mit der der Fachbereich bereits arbeitet.",
        "actions": [
          "Den Ablauf mit dem Fachbereich geklärt und Akzeptanzkriterien vor dem Bauen abgestimmt.",
          "Den Kundenprozess in Next.js gebaut, die Services dahinter auf AWS ECS/Fargate mit DynamoDB und Cognito, angebunden an die Europace-API.",
          "Den Kundenprozess mit End-to-End-Tests abgesichert und über Staging ausgeliefert."
        ],
        "resultLabel": "Ergebnis",
        "result": "Umgesetzt: ein Kundenprozess mit automatischer Vorgangsanlage in Europace, betrieben auf AWS-Infrastruktur, die ich mitbetreue.",
        "stack": [
          "Next.js",
          "Node.js",
          "Europace-API",
          "AWS ECS/Fargate",
          "DynamoDB",
          "Cognito"
        ]
      },
      {
        "id": "cognito-roles",
        "tag": "Qualitypool · Berechtigungen",
        "title": "Benutzerrollen mit vorhandenen Cognito-Gruppen umsetzen",
        "situation": "Die Hauptplattform brauchte unterschiedliche Benutzertypen. Cognito war bereits im Einsatz; für die Berechtigungen standen unter anderem ein eigener Service oder die Produktionsdatenbank zur Diskussion.",
        "actions": [
          "Ich schlug Cognito-Gruppen vor und begründete, warum sie für diese Anforderungen zur bestehenden Lösung passten.",
          "Ich trieb diese Entscheidung voran, auch mit Blick darauf, wie der Projektmanager Benutzern später selbst Zugriffsrechte zuweisen konnte."
        ],
        "resultLabel": "Ergebnis",
        "result": "Die Lösung wurde mit Cognito-Gruppen umgesetzt. Benutzer und Zugriffsrechte blieben übersichtlich; der Projektmanager konnte Berechtigungen selbst zuweisen. Ein zusätzlicher Berechtigungsservice war dafür nicht nötig.",
        "stack": [
          "Amazon Cognito"
        ]
      },
      {
        "id": "migration",
        "tag": "Qualitypool · Modernisierung",
        "title": "Produktionsanwendungen modernisieren, während das Team weiter ausliefert",
        "situation": "Mehrere Produktionsanwendungen brauchten React- und Next.js-Upgrades und einen Wechsel von Chakra UI zu Mantine. Die Feature-Arbeit durfte dafür nicht stehen bleiben.",
        "actions": [
          "Das Vorgehen aufgeschrieben und vor dem Start mit dem Team abgestimmt.",
          "Schritt für Schritt in kleinen, reviewbaren Pull Requests migriert, sodass die Produktion durchgehend lief.",
          "Tests und CI-Prüfungen haben bei jedem Schritt Regressionen abgefangen."
        ],
        "resultLabel": "Ergebnis",
        "result": "Anwendungen aktualisiert und auf Mantine umgestellt. Nebenbei wurden automatisierte Tests, CI/CD, Logging und Monitoring verbessert.",
        "stack": [
          "React",
          "Next.js",
          "Mantine",
          "Jest",
          "CI/CD"
        ]
      },
      {
        "id": "injixo",
        "tag": "InVision · Workforce-Management-SaaS (injixo)",
        "title": "Contact-Center-Daten im großen Maßstab, von der Anbindung bis zur Prognose",
        "situation": "injixo ist eine Workforce-Management-SaaS für Contact-Center mit Tausenden Kunden. Sie verarbeitet einen hohen, ständigen Datenstrom aus vielen verschiedenen ACDs – den Telefonanlagen, die Anrufe verteilen – und sagt vorher, wie viele Anrufe jedes Contact-Center bekommt.",
        "actions": [
          "Im Integrationsteam Kundendaten aus vielen verschiedenen ACD-Systemen unter hoher Last in die Plattform gebracht.",
          "Im Prognoseteam an der Vorhersage des eingehenden Anrufvolumens mitgearbeitet.",
          "Altfunktionen in altem JavaScript für den eingestellten Internet Explorer erweitert und in die Cloud-Plattform migriert.",
          "Danach im DevOps-Team gearbeitet sowie das Docebo-LMS und konfigurierbare Netzwerk-Zugriffsregeln ins Produkt integriert."
        ],
        "resultLabel": "Was es mir gebracht hat",
        "result": "Ich kenne das Produkt von Ende zu Ende – von der Datenanbindung über die Prognose bis zum Betrieb – und bin es gewohnt, in Teams von 4 bis 10 Personen mit wechselnden Methoden und Menschen zu arbeiten."
      },
      {
        "id": "onboarding",
        "tag": "Qualitypool & InVision · Team",
        "title": "Anderen helfen, schnell produktiv zu werden",
        "situation": "Neue Kolleg:innen und Azubis kommen in eine Codebasis mit vielen Integrationen. Allein aus dem Code lernt man die schwer.",
        "actions": [
          "Mit ihnen im Pair an echten Tickets arbeiten, statt nur Doku zu übergeben.",
          "Erklären, wie die Teile zusammenhängen – von der Oberfläche über die APIs bis zur Infrastruktur.",
          "Reviews geben, die das Warum erklären, nicht nur das Was."
        ],
        "resultLabel": "Wo es angefangen hat",
        "result": "In meiner eigenen Ausbildung habe ich zusammen mit einem anderen Azubi eine API für eine interne Wall-Installation erweitert. So habe ich gelernt – und so helfe ich gern."
      }
    ],
    "ossQuestion": "Experimente, die meine Arbeit geprägt haben",
    "ossAnswer": [
      "Ich habe früh mit generativer KI experimentiert: mit einem Blogpost-Generator und einem Werkzeug zum Erstellen und Testen von SQL-Aufgaben zur IHK-Prüfungsvorbereitung.",
      "Ich habe ausprobiert, Websites vollständig mit ChatGPT zu erstellen, und eine Electron-App gebaut, mit der sich Webpräsenzen für Kunden einfacher erstellen lassen, damit sie online Anfragen erhalten können.",
      "In meinem damaligen Unternehmen schlug ich außerdem vor, KI mit festgelegten Regeln auf neue Pull Requests anzuwenden, um Anti-Patterns zu finden. Das war ein Vorschlag, kein eingeführtes System."
    ],
    "soloTitle": "Ausgewählte eigenständige Arbeiten",
    "soloIntro": "Diese Arbeiten entstehen in meiner eigenen Zeit. Meine berufliche Rolle hat Vorrang. Die Auswahl zeigt Ergebnisse und Erfahrungen aus Produktentwicklung, Anleitungen und Kundenwebsites.",
    "projects": [
      {
        "title": "TrackDemos",
        "meta": "Seit 03.2026 · Web live · iOS und Android in Store-Prüfung",
        "url": "https://trackdemos.com",
        "text": "Ich mache selbst Musik und wollte unfertige Aufnahmen privat teilen können. Daraus entstand TrackDemos, entwickelt mit KI-Unterstützung.",
        "details": [
          "Mein Beitrag: Produktidee, Workflows und Verantwortung für die Umsetzung über Web-App, mobile Apps und Backend hinweg.",
          "Technik: React Native (Expo), Next.js und PostgreSQL (Supabase). Zugriffe werden über Datenbankregeln gesteuert, Medien über signierte CloudFront-URLs ausgeliefert.",
          "Stand 09.12.2026: Die Web-Version ist vollständig veröffentlicht. Die iOS- und Android-Versionen werden derzeit von Apple und Google geprüft."
        ]
      },
      {
        "title": "DIY with AI",
        "meta": "11.2026 · Veröffentlichte Anleitungen · Deutsch und Englisch",
        "url": "https://diywithai.cekask.in/de",
        "text": "KI ist leistungsfähig. Damit sie im Alltag hilft, brauchen Menschen verständliche Schritte und Möglichkeiten, Ergebnisse zu prüfen. Meine kostenlosen Anleitungen beginnen mit einer Business-Website und führen zu Abläufen mit Anfragen, Buchungen und bestehenden Tools.",
        "details": [
          "Mein Beitrag: Lernwege, Aufgaben, wiederverwendbare Prompts und Prüfschritte für Menschen ohne technischen Hintergrund, mit KI-Unterstützung umgesetzt.",
          "Entscheidung: Die Anleitungen bauen auf den eigenen Konten und vorhandenen Tools auf. Fortgeschrittene Abläufe sind allgemeiner gehalten, damit sie an unterschiedliche Systeme angepasst werden können.",
          "Verantwortung: Bei Datenverarbeitung und Veröffentlichung gibt es Hinweise auf mögliche rechtliche Risiken und Stellen, an denen qualifizierter Rat nötig ist. Die Anleitungen ersetzen keine Rechtsberatung."
        ]
      },
      {
        "title": "Websites für zwei Kunden",
        "meta": "Kundenprojekte · Erstellung und anschließende Pflege",
        "text": "Für zwei Kunden habe ich Websites und die technische Einrichtung dahinter aufgebaut. Dazu gehören Hosting, Google-SEO und die anschließende Pflege.",
        "details": [
          "Mein Beitrag: Die Websites und ihren Betrieb zusammen betreuen, von der Einrichtung bis zu späteren Änderungen.",
          "Schwerpunkt: Nutzbare Webpräsenzen langfristig pflegen und über die Google-Suche auffindbar machen."
        ]
      }
    ],
    "aiTitle": "Wie ich mit KI arbeite",
    "aiText": [
      "Ich nutze KI intensiv für Implementierung, Recherche, Gestaltung und Textentwürfe, auch auf dieser Website und in meinem Lebenslauf. So kann ich mehr ausprobieren und umsetzen.",
      "Ich lege fest, welches Problem gelöst werden soll, treffe Entscheidungen und prüfe Ergebnisse. Für das, was ich veröffentliche, trage ich die Verantwortung. In der Entwicklung gehören Tests, Reviews und die Prüfung von Zugriffsregeln dazu."
    ],
    "aiCta": "„Wie ich mit KI arbeite“ lesen",
    "aiUrl": "https://howiuseai.cekask.in/de",
    "aboutTitle": "Über mich",
    "aboutText": "Ich habe zunächst Industriemechaniker gelernt und bin über die Ausbildung bei InVision in die Softwareentwicklung gewechselt. Ich mache auch Musik. Mich motiviert, mit Technik etwas zu schaffen, das Menschen tatsächlich nutzen können.",
    "contactTitle": "Lass uns sprechen",
    "contactText": "Ich bin offen für neue Rollen in der Softwareentwicklung, besonders mit TypeScript, AWS oder React Native. Erzähl mir gern, woran dein Team arbeitet.",
    "availability": "Offen für eine neue Stelle · Remote oder hybrid · Raum Düsseldorf"
  }
};
