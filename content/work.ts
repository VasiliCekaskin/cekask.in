import type { Locale } from "@/i18n/config";

/** Home page text, built from the CV (output/resume-source/*.json) and project
 * descriptions Vasili confirmed. Do not invent dates, outcomes, adoption
 * figures, or release status. Experience and skills are read from the CV
 * content (content/<locale>/cv.ts), so they cannot drift from the PDF.
 */

export type Practice = { id: string; title: string; principle: string; points: string[] };
export type Story = { id: string; tag: string; title: string; situation: string; actions: string[]; result: string; resultLabel: string; stack?: string[] };
export type Project = { title: string; meta: string; text: string; details: string[]; url?: string };
export type Featured = {
  title: string;
  meta: string;
  summary: string;
  highlightsTitle: string;
  highlights: string[];
  links: { label: string; url: string }[];
};

export type WorkText = {
  eyebrow: string;
  title: string;
  lead: string;
  emailCta: string;
  cvCta: string;
  pdfCta: string;
  factsLabel: string;
  quickFacts: { label: string; value: string }[];
  featuredTitle: string;
  featured: Featured;
  experienceTitle: string;
  experienceIntro: string;
  experienceMore: string;
  skillsTitle: string;
  practicesTitle: string;
  practicesIntro: string;
  practicesSummary: string;
  practices: Practice[];
  storiesTitle: string;
  storiesIntro: string;
  storiesSummary: string;
  situationLabel: string;
  actionsLabel: string;
  stories: Story[];
  aiTitle: string;
  aiText: string[];
  aiCta: string;
  aiUrl: string;
  moreTitle: string;
  moreIntro: string;
  detailsSummary: string;
  projects: Project[];
  aboutTitle: string;
  aboutText: string;
  contactTitle: string;
  contactText: string;
  availability: string;
};

export const work: Record<Locale, WorkText> = {
  "en": {
    "eyebrow": "Software engineer · Full-stack & cloud · Düsseldorf",
    "title": "Vasili Cekaskin",
    "lead": "I build web applications and the AWS platforms behind them, from requirement to production. In the Hypoport group I work on a partner portal used by more than 5,000 people, mortgage workflows connected to Europace, and the CDK-based cloud platform behind them. My current personal project, IncidentLab, is an AI agent on Amazon Bedrock with RAG and my own MCP server.",
    "emailCta": "Email me",
    "cvCta": "CV on this site",
    "pdfCta": "Download CV (PDF)",
    "factsLabel": "At a glance",
    "quickFacts": [
      {
        "label": "Role",
        "value": "Software engineer, full-stack & cloud"
      },
      {
        "label": "Experience",
        "value": "Engineer since 02.2022; building software since 2019, including my apprenticeship"
      },
      {
        "label": "Currently",
        "value": "Hypoport group (Qualitypool, later 1Blick), six-person team"
      },
      {
        "label": "Core stack",
        "value": "TypeScript, React, Next.js, Node.js, AWS (CDK), PostgreSQL, DynamoDB"
      },
      {
        "label": "Location",
        "value": "Düsseldorf · remote, hybrid or on-site nearby"
      },
      {
        "label": "Languages",
        "value": "German (native), English and Russian (fluent)"
      }
    ],
    "featuredTitle": "Featured project",
    "featured": {
      "title": "IncidentLab: an AI agent that finds the root cause of outages",
      "meta": "Personal project · 12.2026 · Amazon Bedrock, RAG, MCP, AWS CDK",
      "summary": "An AI agent investigates simulated production outages like an on-call engineer: it reads logs, metrics and the deploy history through my own MCP server and searches runbooks with RAG. Every answer is graded against the known cause, so models and retrieval strategies can be compared on accuracy, cost and latency.",
      "highlightsTitle": "What you can check in the code",
      "highlights": [
        "Agent loop on Amazon Bedrock with hard limits and a schema-checked final diagnosis.",
        "My own MCP server with role-based access and an audit log; runbook search with keyword, embedding and hybrid retrieval, compared head to head.",
        "Evaluation harness with rule-based grading and a prompt-injection test suite. The published results are generated from the raw data, not written by hand.",
        "Serverless on AWS, defined in CDK: layered cost limits up to an automatic budget kill switch, each covered by an infrastructure test.",
        "Reproducible: fork the repository, run one setup command and one GitHub Actions workflow, and the whole system runs in your own AWS account, deployed without stored keys (OIDC)."
      ],
      "links": [
        {
          "label": "Live demo",
          "url": "https://incidentlab.cekask.in"
        },
        {
          "label": "Source code",
          "url": "https://github.com/VasiliCekaskin/incidentlab"
        },
        {
          "label": "Deploy your own copy",
          "url": "https://github.com/VasiliCekaskin/incidentlab#deploy-your-own-copy"
        }
      ]
    },
    "experienceTitle": "Experience",
    "experienceIntro": "The highlights from my CV. Every point is described in full in the CV.",
    "experienceMore": "Full CV with education",
    "skillsTitle": "Technical skills",
    "practicesTitle": "How I work in a team",
    "practicesIntro": "Working practices from my teams in the Hypoport group and at InVision.",
    "practicesSummary": "Testing, reviews, operations and working with the business",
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
    "storiesTitle": "Examples from my work",
    "storiesIntro": "Seven examples from project work: the problem, what I decided and did, and what changed.",
    "storiesSummary": "Read the example",
    "situationLabel": "Situation",
    "actionsLabel": "What I did with the team",
    "stories": [
      {
        "id": "europace",
        "tag": "Hypoport group · Mortgage",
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
        "tag": "Hypoport group · Authorization",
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
        "tag": "Hypoport group · Data safety",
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
        "tag": "Hypoport group · Modernization",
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
        "tag": "Hypoport group & InVision · Team",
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
    "aiTitle": "How I approach AI",
    "aiText": [
      "I use AI extensively for implementation, research, design exploration and drafting, including this website and my CV. It allows me to explore and build more.",
      "I define the problem, make decisions and check results. I take responsibility for what I publish. In development, that includes tests, reviews and checking access rules."
    ],
    "aiCta": "Read “How I approach AI”",
    "aiUrl": "https://howiuseai.cekask.in/en",
    "moreTitle": "More of my work",
    "moreIntro": "Done in my own time; my job comes first.",
    "detailsSummary": "Contribution and decisions",
    "projects": [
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
    "aboutTitle": "About me",
    "aboutText": "I trained as an industrial mechanic before moving into software through an apprenticeship at InVision. I also make music. What motivates me is using technology to build something people can actually use.",
    "contactTitle": "Let’s talk",
    "contactText": "I’m open to software engineering roles, especially full-stack and cloud work with TypeScript and AWS, and AI integration. Tell me what your team is working on.",
    "availability": "Open to a new role · Remote, hybrid or on-site in the Düsseldorf area"
  },
  "de": {
    "eyebrow": "Softwareentwickler · Full-Stack & Cloud · Düsseldorf",
    "title": "Vasili Cekaskin",
    "lead": "Ich entwickle Webanwendungen und die AWS-Plattformen dahinter, von der Anforderung bis in den Betrieb. In der Hypoport-Gruppe arbeite ich an einem Vertriebspartnerportal mit über 5.000 Nutzern, an Baufinanzierungsprozessen mit Europace-Anbindung und an der CDK-basierten Cloud-Plattform dahinter. Mein aktuelles Eigenprojekt IncidentLab ist ein KI-Agent auf Amazon Bedrock mit RAG und eigenem MCP-Server.",
    "emailCta": "E-Mail schreiben",
    "cvCta": "Lebenslauf auf der Website",
    "pdfCta": "Lebenslauf herunterladen (PDF)",
    "factsLabel": "Auf einen Blick",
    "quickFacts": [
      {
        "label": "Rolle",
        "value": "Softwareentwickler, Full-Stack & Cloud"
      },
      {
        "label": "Erfahrung",
        "value": "Entwickler seit 02.2022; Softwareentwicklung seit 2019 einschließlich Ausbildung"
      },
      {
        "label": "Aktuell",
        "value": "Hypoport-Gruppe (Qualitypool, später 1Blick), sechsköpfiges Team"
      },
      {
        "label": "Kern-Stack",
        "value": "TypeScript, React, Next.js, Node.js, AWS (CDK), PostgreSQL, DynamoDB"
      },
      {
        "label": "Standort",
        "value": "Düsseldorf · remote, hybrid oder vor Ort in der Nähe"
      },
      {
        "label": "Sprachen",
        "value": "Deutsch (Muttersprache), Englisch und Russisch (fließend)"
      }
    ],
    "featuredTitle": "Ausgewähltes Projekt",
    "featured": {
      "title": "IncidentLab: ein KI-Agent, der die Ursache von Störungen findet",
      "meta": "Eigenprojekt · 12.2026 · Amazon Bedrock, RAG, MCP, AWS CDK",
      "summary": "Ein KI-Agent untersucht simulierte Produktionsstörungen wie ein Entwickler in Rufbereitschaft: Er liest Logs, Metriken und die Deploy-Historie über meinen eigenen MCP-Server und durchsucht Runbooks per RAG. Jede Antwort wird mit der bekannten Ursache abgeglichen, sodass sich Modelle und Suchstrategien nach Treffsicherheit, Kosten und Laufzeit vergleichen lassen.",
      "highlightsTitle": "Was Sie im Code prüfen können",
      "highlights": [
        "Agenten-Schleife auf Amazon Bedrock mit harten Limits und einer schemageprüften Abschlussdiagnose.",
        "Eigener MCP-Server mit rollenbasiertem Zugriff und Audit-Log; Runbook-Suche mit Stichwort-, Embedding- und hybrider Suche im direkten Vergleich.",
        "Evaluierung mit regelbasierter Bewertung und einer Testreihe gegen Prompt Injection. Die veröffentlichten Ergebnisse werden aus den Rohdaten erzeugt, nicht von Hand geschrieben.",
        "Serverlos auf AWS, definiert mit CDK: gestufte Kostenlimits bis zur automatischen Budget-Notbremse, jede Stufe durch einen Infrastruktur-Test abgesichert.",
        "Reproduzierbar: Repository forken, einen Setup-Befehl und einen GitHub-Actions-Workflow ausführen, und das ganze System läuft im eigenen AWS-Konto, ausgerollt ohne gespeicherte Schlüssel (OIDC)."
      ],
      "links": [
        {
          "label": "Live-Demo",
          "url": "https://incidentlab.cekask.in"
        },
        {
          "label": "Quellcode",
          "url": "https://github.com/VasiliCekaskin/incidentlab"
        },
        {
          "label": "Eigene Kopie ausrollen",
          "url": "https://github.com/VasiliCekaskin/incidentlab#deploy-your-own-copy"
        }
      ]
    },
    "experienceTitle": "Berufserfahrung",
    "experienceIntro": "Die wichtigsten Punkte aus meinem Lebenslauf. Ausführlich steht jeder Punkt im Lebenslauf.",
    "experienceMore": "Vollständiger Lebenslauf mit Ausbildung",
    "skillsTitle": "Technische Kenntnisse",
    "practicesTitle": "So arbeite ich im Team",
    "practicesIntro": "Arbeitsweisen aus meinen Teams in der Hypoport-Gruppe und bei InVision.",
    "practicesSummary": "Testen, Reviews, Betrieb und Zusammenarbeit mit dem Fachbereich",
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
    "storiesTitle": "Beispiele aus meiner Arbeit",
    "storiesIntro": "Sieben Beispiele aus der Projektarbeit: das Problem, was ich entschieden und getan habe und was sich dadurch geändert hat.",
    "storiesSummary": "Beispiel ansehen",
    "situationLabel": "Ausgangslage",
    "actionsLabel": "Was ich mit dem Team gemacht habe",
    "stories": [
      {
        "id": "europace",
        "tag": "Hypoport-Gruppe · Baufinanzierung",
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
        "tag": "Hypoport-Gruppe · Berechtigungen",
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
        "tag": "Hypoport-Gruppe · Datensicherheit",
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
        "tag": "Hypoport-Gruppe · Modernisierung",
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
        "tag": "Hypoport-Gruppe & InVision · Team",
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
    "aiTitle": "Wie ich mit KI arbeite",
    "aiText": [
      "Ich nutze KI intensiv für Implementierung, Recherche, Gestaltung und Textentwürfe, auch auf dieser Website und in meinem Lebenslauf. So kann ich mehr ausprobieren und umsetzen.",
      "Ich lege fest, welches Problem gelöst werden soll, treffe Entscheidungen und prüfe Ergebnisse. Für das, was ich veröffentliche, trage ich die Verantwortung. In der Entwicklung gehören Tests, Reviews und die Prüfung von Zugriffsregeln dazu."
    ],
    "aiCta": "„Wie ich mit KI arbeite“ lesen",
    "aiUrl": "https://howiuseai.cekask.in/de",
    "moreTitle": "Weitere Arbeiten",
    "moreIntro": "In meiner eigenen Zeit entstanden; mein Beruf hat Vorrang.",
    "detailsSummary": "Beitrag und Entscheidungen",
    "projects": [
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
    "aboutTitle": "Über mich",
    "aboutText": "Ich habe zunächst Industriemechaniker gelernt und bin über die Ausbildung bei InVision in die Softwareentwicklung gewechselt. Ich mache auch Musik. Mich motiviert, mit Technik etwas zu schaffen, das Menschen tatsächlich nutzen können.",
    "contactTitle": "Lass uns sprechen",
    "contactText": "Ich bin offen für neue Rollen in der Softwareentwicklung, besonders Full-Stack- und Cloud-Arbeit mit TypeScript und AWS sowie KI-Integration. Erzählen Sie mir gern, woran Ihr Team arbeitet.",
    "availability": "Offen für eine neue Stelle · Remote, hybrid oder vor Ort im Raum Düsseldorf"
  }
};
