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
    "lead": "At Qualitypool (Hypoport group) I take projects from requirement to production: Next.js applications, AWS backends built with CDK, and integrations with partner systems such as Europace and Ninox. Alongside my job I designed, built and run TrackDemos on my own, a web and mobile product with 40+ registered users.",
    "emailCta": "Email me",
    "cvCta": "Read my CV",
    "facts": [
      "Building software since 2019, including my apprenticeship",
      "Integrations, forecast and DevOps teams at InVision; product work at Qualitypool",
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
    "storiesIntro": "Seven examples from project work: the problem, what I decided and did, and what changed.",
    "situationLabel": "Situation",
    "actionsLabel": "What I did with the team",
    "stories": [
      {
        "id": "europace",
        "tag": "Qualitypool · Mortgage",
        "title": "Mortgage self-disclosure: no more manual transfer into Europace",
        "situation": "Customer data for mortgage applications had to be transferred into Europace by hand. On top of that, every mortgage broker had to be able to offer the application under their own brand.",
        "actions": [
          "Owned and built the project jointly with a junior developer. We chose to pair on it because errors would directly affect end customers and the reputation of our brokers.",
          "Led the technical decisions: the broker is resolved from the first URL path segment, session state lives in DynamoDB.",
          "Built the Next.js customer flow on AWS ECS/Fargate with Cognito, connected to the Europace API so cases are created automatically.",
          "Covered the customer flow with end-to-end tests and released it through staging."
        ],
        "resultLabel": "Result",
        "result": "Cases arrive in Europace automatically instead of being typed in by hand, and each broker offers the application under their own brand.",
        "stack": [
          "Next.js",
          "Europace API",
          "AWS ECS/Fargate",
          "DynamoDB",
          "Cognito"
        ]
      },
      {
        "id": "cognito-roles",
        "tag": "Qualitypool · Authorization",
        "title": "One source of user roles for the partner portal MYQ",
        "situation": "MYQ, the partner portal with one app for finance and one for insurance, needed several user types. Cognito was already in use; a separate authorization service and permissions in the production database were also discussed.",
        "actions": [
          "Proposed Cognito groups as the single source of user roles, then designed and implemented the solution myself.",
          "Migrated the existing records in two Hasura databases (application and metrics) and updated both portal apps to read roles from the new source.",
          "Restored roles into the session through a Cognito pre-authentication Lambda. That is a pragmatic trade-off, not best practice; I made it explicit to the team and recommended a dedicated authorization service for the long term."
        ],
        "resultLabel": "Result",
        "result": "Roles live in one place and the project manager assigns access directly, without a new service to build and run.",
        "stack": [
          "Amazon Cognito",
          "AWS Lambda",
          "Hasura",
          "GraphQL",
          "Next.js"
        ]
      },
      {
        "id": "ninox",
        "tag": "Qualitypool · Data safety",
        "title": "Moving business-critical documents out of Ninox without losing one",
        "situation": "Customer documents stored in the Ninox cloud database put heavy load on the instance, and a view the business relied on no longer worked. The documents are business-critical: losing one was not an option.",
        "actions": [
          "Owned the project end to end: S3 became the primary store, and every document stays retrievable from Ninox at any time.",
          "Verified the migration for completeness before anything was deleted in Ninox.",
          "Changed files are detected by checksum in Ninox; users are notified and can re-import the stored file with one button."
        ],
        "resultLabel": "Result",
        "result": "Around 90 % less data fetched from the Ninox instance, and the crucial view works again.",
        "stack": [
          "AWS S3",
          "AWS CDK",
          "Ninox"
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
        "title": "Contact-center data from intake to forecast to operations",
        "situation": "injixo is a workforce-management SaaS for contact centers with thousands of customers. It takes in a constant stream of data from the customers' phone systems (ACDs) and forecasts how many calls each contact center will get. I worked in three of its teams.",
        "actions": [
          "Integrations team: integrated Five9, Talkdesk, Zendesk and Sikom in pair programming with a senior engineer, bringing different formats and near-real-time feeds into one data model (Ruby on Rails). Maintained a Go-based Windows connector for legacy on-premises systems.",
          "Forecast team: worked on the forecast that predicts incoming call volume, the part of the product built on that data.",
          "DevOps team: worked on the Kubernetes platform between engineering and operations, on necessary work no dedicated team had time for. Built alerting on service errors that emailed us when a service failed, an early step towards company-wide SLOs.",
          "Debugged performance problems under load, error spikes after releases and customer tickets with Prometheus metrics and logs in Kibana/Elasticsearch.",
          "Also: custom Ruby code inside complex C++ applications (development in a dedicated VM, rollout to all customers), migrating legacy Internet Explorer JavaScript into the cloud platform, and IP allowlisting per customer account."
        ],
        "resultLabel": "What it gave me",
        "result": "I know the product end to end, from data intake through forecasting to operations. In the DevOps team I learned how clear, well-designed infrastructure gives product teams new capabilities."
      },
      {
        "id": "docebo",
        "tag": "InVision · Product integration",
        "title": "A branded learning platform inside injixo",
        "situation": "injixo users should take trainings without leaving injixo, and the product team needed control over which courses each customer gets.",
        "actions": [
          "Integrated the Docebo LMS end to end, branded as injixo, so users never see that Docebo runs the trainings.",
          "Kept users and enrolments in sync between both systems, so the product team can allow or block individual courses from within injixo."
        ],
        "resultLabel": "Result",
        "result": "Trainings run inside injixo under its brand, and course access is controlled from the product.",
        "stack": [
          "Docebo LMS"
        ]
      },
      {
        "id": "onboarding",
        "tag": "Qualitypool & InVision · Team",
        "title": "Helping others get productive",
        "situation": "New colleagues and apprentices join a codebase with many integrations, which is hard to learn from the code alone.",
        "actions": [
          "Pair with them on real tickets instead of only handing over documentation.",
          "Explain my approach and how the connected systems fit together, from the interface through the APIs to the infrastructure.",
          "Give reviews that explain the why, not only the what."
        ],
        "resultLabel": "Where it started",
        "result": "In my apprenticeship I built a Crystal WebSocket server for the LED wall together with another apprentice, so the wall could be reprogrammed live like a 2D canvas. Learning side by side is how I learned, and how I like to help."
      }
    ],
    "ossQuestion": "Experiments that shaped my work",
    "ossAnswer": [
      "My early experiments with generative AI included a blog-post generator and a tool for creating and testing SQL exercises for IHK exam preparation.",
      "I experimented with generating complete websites using ChatGPT and built an Electron app to make it easier to create customer web presences for receiving enquiries online.",
      "At my company at the time, I also proposed using AI with defined rules to identify anti-patterns in new pull requests. This was a proposal, not an adopted system."
    ],
    "soloTitle": "Selected independent work",
    "soloIntro": "I develop this work in my own time. My professional role takes priority. The selection shows a product I run on my own, guides on using AI, and websites I set up for friends.",
    "projects": [
      {
        "title": "TrackDemos",
        "meta": "Since 03.2026 · 40+ registered users · Web live · iOS and Android in store review",
        "url": "https://trackdemos.com",
        "text": "I make music myself and wanted a way to share unfinished recordings privately with friends. TrackDemos is that product. I designed, built and run it alone, with AI assistance and a review process I can vouch for.",
        "details": [
          "Usage: over 40 registered users, hundreds of plays per month and regular uploads from a core group of musicians.",
          "Stack: Next.js web app and API on AWS ECS/Fargate, React Native (Expo) apps for iOS and Android, PostgreSQL (Supabase), subscriptions via RevenueCat (App Store, Google Play, web), six languages.",
          "Authorization in the database: PostgreSQL row-level security is the access boundary. Friends get per-song capabilities (listen, comment, download, …) that end with the friendship; the admin client is limited to a CI-checked allowlist and access rules are covered by SQL tests.",
          "Media pipeline (AWS CDK): a Lambda with ffmpeg turns private S3 originals into AAC renditions and waveforms, failures go to an SQS dead-letter queue, and playback runs via CloudFront URLs signed for 15 minutes.",
          "AI with a limits gate: Whisper transcription and GPT-4o-mini tagging for Pro users sit behind a Postgres function with a per-user transaction lock, monthly and daily quotas and at most three parallel jobs.",
          "Process: changes are classified into risk levels by rules; authorization, billing and migration changes need a written plan, an independent AI security review and my approval before they ship."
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
        "title": "Websites for two friends",
        "meta": "Unpaid · Setup, hosting and Google SEO",
        "text": "I built websites for two friends free of charge, including the technical setup, hosting and search optimization.",
        "details": [
          "My contribution: setup, hosting and making the sites findable through Google Search."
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
    "lead": "Bei Qualitypool (Hypoport-Gruppe) bringe ich Projekte von der Anforderung bis in den Betrieb: Next.js-Anwendungen, AWS-Backends mit CDK und Integrationen in Partnersysteme wie Europace und Ninox. Neben dem Beruf habe ich TrackDemos allein konzipiert, entwickelt und betreibe es: ein Web- und Mobile-Produkt mit über 40 registrierten Nutzern.",
    "emailCta": "E-Mail schreiben",
    "cvCta": "Lebenslauf ansehen",
    "facts": [
      "Softwareentwicklung seit 2019, einschließlich Ausbildung",
      "Integrations-, Prognose- und DevOps-Team bei InVision; Produktarbeit bei Qualitypool",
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
    "storiesIntro": "Sieben Beispiele aus der Projektarbeit: das Problem, was ich entschieden und getan habe und was sich dadurch geändert hat.",
    "situationLabel": "Ausgangslage",
    "actionsLabel": "Was ich mit dem Team gemacht habe",
    "stories": [
      {
        "id": "europace",
        "tag": "Qualitypool · Baufinanzierung",
        "title": "Selbstauskunft: Schluss mit der manuellen Übertragung nach Europace",
        "situation": "Kundendaten für Baufinanzierungen mussten von Hand nach Europace übertragen werden. Außerdem sollte jeder Finanzierungsmakler die Anwendung unter eigener Marke anbieten können.",
        "actions": [
          "Das Projekt gemeinsam mit einem Junior-Entwickler verantwortet und umgesetzt – bewusst im Pairing, weil Fehler direkt Endkunden und den Ruf unserer Vermittler getroffen hätten.",
          "Die technischen Entscheidungen geleitet: Der Makler wird aus dem ersten URL-Pfadsegment ermittelt, der Sitzungszustand liegt in DynamoDB.",
          "Den Next.js-Kundenprozess auf AWS ECS/Fargate mit Cognito gebaut und an die Europace-API angebunden, sodass Vorgänge automatisch entstehen.",
          "Den Kundenprozess mit End-to-End-Tests abgesichert und über Staging ausgeliefert."
        ],
        "resultLabel": "Ergebnis",
        "result": "Vorgänge landen automatisch in Europace statt per Hand, und jeder Makler bietet die Anwendung unter eigener Marke an.",
        "stack": [
          "Next.js",
          "Europace-API",
          "AWS ECS/Fargate",
          "DynamoDB",
          "Cognito"
        ]
      },
      {
        "id": "cognito-roles",
        "tag": "Qualitypool · Berechtigungen",
        "title": "Eine Quelle für Nutzerrollen im Vertriebspartnerportal MYQ",
        "situation": "MYQ, das Vertriebspartnerportal mit je einer App für Finanzierung und Versicherung, brauchte mehrere Nutzertypen. Cognito war bereits im Einsatz; diskutiert wurden auch ein eigener Berechtigungsservice und Rechte in der Produktionsdatenbank.",
        "actions": [
          "Cognito-Gruppen als einzige Quelle für Nutzerrollen vorgeschlagen und die Lösung anschließend selbst konzipiert und umgesetzt.",
          "Bestehende Datensätze in zwei Hasura-Datenbanken (Anwendung und Metriken) migriert und beide Portal-Apps auf die neue Rollenquelle umgestellt.",
          "Rollen per Cognito-Pre-Authentication-Lambda in die Sitzung übernommen. Das ist ein pragmatischer Kompromiss, keine Best Practice; ich habe ihn im Team offen benannt und langfristig einen eigenen Autorisierungsdienst empfohlen."
        ],
        "resultLabel": "Ergebnis",
        "result": "Rollen liegen an einer Stelle, und der Projektmanager vergibt Zugriffe direkt, ohne zusätzlichen Service, der gebaut und betrieben werden muss.",
        "stack": [
          "Amazon Cognito",
          "AWS Lambda",
          "Hasura",
          "GraphQL",
          "Next.js"
        ]
      },
      {
        "id": "ninox",
        "tag": "Qualitypool · Datensicherheit",
        "title": "Geschäftskritische Dokumente aus Ninox verlagern, ohne eines zu verlieren",
        "situation": "In der Ninox-Cloud-Datenbank gespeicherte Kundendokumente belasteten die Instanz stark, und eine Ansicht, auf die der Fachbereich angewiesen war, funktionierte nicht mehr. Die Dokumente sind geschäftskritisch: Keines durfte verloren gehen.",
        "actions": [
          "Das Projekt vollständig verantwortet: S3 wurde zum primären Speicher, jedes Dokument bleibt jederzeit aus Ninox abrufbar.",
          "Die Migration vor jedem Löschen in Ninox auf Vollständigkeit geprüft.",
          "Geänderte Dateien erkennt Ninox per Prüfsumme; Nutzer werden informiert und können die gespeicherte Datei per Knopfdruck neu importieren."
        ],
        "resultLabel": "Ergebnis",
        "result": "Rund 90 % weniger abgerufene Daten von der Ninox-Instanz, und die wichtige Ansicht funktioniert wieder.",
        "stack": [
          "AWS S3",
          "AWS CDK",
          "Ninox"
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
        "title": "Contact-Center-Daten von der Anbindung über die Prognose bis zum Betrieb",
        "situation": "injixo ist eine Workforce-Management-SaaS für Contact-Center mit Tausenden Kunden. Sie verarbeitet einen ständigen Datenstrom aus den Telefonanlagen (ACDs) der Kunden und sagt vorher, wie viele Anrufe jedes Contact-Center bekommt. Ich war in drei ihrer Teams.",
        "actions": [
          "Integrationsteam: Five9, Talkdesk, Zendesk und Sikom im Pair Programming mit einem Senior-Entwickler angebunden; unterschiedliche Formate und Datenströme nahezu in Echtzeit in ein gemeinsames Datenmodell überführt (Ruby on Rails). Einen Go-basierten Windows-Connector für ältere On-Premises-Anlagen gewartet.",
          "Prognoseteam: an der Vorhersage des eingehenden Anrufvolumens mitgearbeitet – dem Teil des Produkts, der auf diesen Daten aufbaut.",
          "DevOps-Team: auf der Kubernetes-Plattform an der Schnittstelle zwischen Entwicklung und Betrieb die notwendige Arbeit übernommen, für die kein Team Zeit hatte. Ein Alerting auf Service-Fehler gebaut, das uns per Mail informierte, wenn ein Service ausfiel – ein erster Schritt zu unternehmensweiten SLOs.",
          "Performance-Probleme unter Last, Fehleranstiege nach Releases und Kundentickets mit Prometheus-Metriken und Logs in Kibana/Elasticsearch untersucht.",
          "Außerdem: Ruby-Code in komplexen C++-Anwendungen (Entwicklung in einer eigenen VM, Rollout an alle Kunden), Migration von Internet-Explorer-JavaScript in die Cloud-Plattform und IP-Allowlisting pro Kundenkonto."
        ],
        "resultLabel": "Was es mir gebracht hat",
        "result": "Ich kenne das Produkt von Ende zu Ende – von der Datenanbindung über die Prognose bis zum Betrieb. Im DevOps-Team habe ich gelernt, wie klare, gut gestaltete Infrastruktur Produktteams neue Möglichkeiten gibt."
      },
      {
        "id": "docebo",
        "tag": "InVision · Produktintegration",
        "title": "Eine Lernplattform im injixo-Branding",
        "situation": "injixo-Nutzer sollten Schulungen absolvieren, ohne injixo zu verlassen, und das Produktteam brauchte Kontrolle darüber, welche Kurse jeder Kunde bekommt.",
        "actions": [
          "Das Docebo-LMS vollständig integriert und im injixo-Branding ausgeliefert, sodass Nutzer nicht sehen, dass Docebo die Schulungen ausführt.",
          "Nutzer- und Kursdaten zwischen beiden Systemen synchron gehalten, damit das Produktteam einzelne Kurse direkt in injixo freigeben oder sperren kann."
        ],
        "resultLabel": "Ergebnis",
        "result": "Schulungen laufen in injixo unter eigener Marke, und der Kurszugang wird aus dem Produkt gesteuert.",
        "stack": [
          "Docebo LMS"
        ]
      },
      {
        "id": "onboarding",
        "tag": "Qualitypool & InVision · Team",
        "title": "Anderen helfen, schnell produktiv zu werden",
        "situation": "Neue Kolleg:innen und Azubis kommen in eine Codebasis mit vielen Integrationen. Allein aus dem Code lernt man die schwer.",
        "actions": [
          "Mit ihnen im Pair an echten Tickets arbeiten, statt nur Doku zu übergeben.",
          "Meinen Lösungsansatz erklären und zeigen, wie die angebundenen Systeme zusammenhängen – von der Oberfläche über die APIs bis zur Infrastruktur.",
          "Reviews geben, die das Warum erklären, nicht nur das Was."
        ],
        "resultLabel": "Wo es angefangen hat",
        "result": "In meiner Ausbildung habe ich zusammen mit einem anderen Azubi einen WebSocket-Server in Crystal für die LED-Wand gebaut, sodass sich die Wand wie eine 2D-Fläche live umprogrammieren ließ. So habe ich gelernt – und so helfe ich gern."
      }
    ],
    "ossQuestion": "Experimente, die meine Arbeit geprägt haben",
    "ossAnswer": [
      "Ich habe früh mit generativer KI experimentiert: mit einem Blogpost-Generator und einem Werkzeug zum Erstellen und Testen von SQL-Aufgaben zur IHK-Prüfungsvorbereitung.",
      "Ich habe ausprobiert, Websites vollständig mit ChatGPT zu erstellen, und eine Electron-App gebaut, mit der sich Webpräsenzen für Kunden einfacher erstellen lassen, damit sie online Anfragen erhalten können.",
      "In meinem damaligen Unternehmen schlug ich außerdem vor, KI mit festgelegten Regeln auf neue Pull Requests anzuwenden, um Anti-Patterns zu finden. Das war ein Vorschlag, kein eingeführtes System."
    ],
    "soloTitle": "Ausgewählte eigenständige Arbeiten",
    "soloIntro": "Diese Arbeiten entstehen in meiner eigenen Zeit. Meine berufliche Rolle hat Vorrang. Die Auswahl zeigt ein Produkt, das ich allein betreibe, Anleitungen zum Einsatz von KI und Websites, die ich für Freunde eingerichtet habe.",
    "projects": [
      {
        "title": "TrackDemos",
        "meta": "Seit 03.2026 · über 40 registrierte Nutzer · Web live · iOS und Android in Store-Prüfung",
        "url": "https://trackdemos.com",
        "text": "Ich mache selbst Musik und wollte unfertige Aufnahmen privat mit Freunden teilen können. TrackDemos ist dieses Produkt. Ich habe es allein konzipiert, entwickelt und betreibe es – mit KI-Unterstützung und einem Review-Prozess, für den ich geradestehe.",
        "details": [
          "Nutzung: über 40 registrierte Nutzer, Hunderte Wiedergaben pro Monat und regelmäßige Uploads einer festen Gruppe von Musikern.",
          "Technik: Next.js-Web-App und API auf AWS ECS/Fargate, React-Native-Apps (Expo) für iOS und Android, PostgreSQL (Supabase), Abos über RevenueCat (App Store, Google Play, Web), sechs Sprachen.",
          "Autorisierung in der Datenbank: Row-Level Security in PostgreSQL ist die Zugriffsgrenze. Freunde erhalten Rechte pro Song (anhören, kommentieren, herunterladen, …), die mit der Freundschaft erlöschen; der Admin-Client ist auf eine in CI geprüfte Allowlist beschränkt, Zugriffsregeln sind mit SQL-Tests abgesichert.",
          "Medien-Pipeline (AWS CDK): Eine Lambda mit ffmpeg erzeugt aus privaten S3-Originalen AAC-Versionen und Wellenformen, Fehler landen in einer SQS-Dead-Letter-Queue, Wiedergabe über CloudFront-URLs mit 15 Minuten Gültigkeit.",
          "KI mit Limit-Gate: Whisper-Transkription und GPT-4o-mini-Tagging für Pro-Nutzer hinter einer Postgres-Funktion mit Transaktionssperre pro Nutzer, Monats- und Tageskontingent und höchstens drei parallelen Jobs.",
          "Prozess: Änderungen werden regelbasiert Risikostufen zugeordnet; Änderungen an Autorisierung, Abrechnung und Migrationen brauchen einen schriftlichen Plan, ein unabhängiges KI-Security-Review und meine Freigabe."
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
        "title": "Websites für zwei Freunde",
        "meta": "Unentgeltlich · Einrichtung, Hosting und Google-SEO",
        "text": "Für zwei Freunde habe ich kostenlos Websites gebaut, inklusive technischer Einrichtung, Hosting und Suchmaschinenoptimierung.",
        "details": [
          "Mein Beitrag: Einrichtung, Hosting und Auffindbarkeit über die Google-Suche."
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
