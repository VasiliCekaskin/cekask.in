import Image from "next/image";
import { profile } from "@/content";
import type { Locale } from "@/i18n/config";
import styles from "./Portfolio.module.css";
import { GuideIllustration, ProductIllustration, WorkflowIllustration } from "./SceneIllustrations";
import { WorkflowDemo } from "./WorkflowDemo";

const copy = {
  en: {
    navWork: "Selected work",
    navAbout: "How I work",
    navCv: "CV",
    eyebrow: "Software engineer · Ratingen, Germany",
    title: "Hi, I’m Vasili.",
    intro: "I build and operate software for mortgage applications at Qualitypool. Alongside that, I’ve built a product for iOS, Android and the web.",
    workCta: "See selected work",
    contactCta: "Let’s talk",
    proof: ["Software development since 2019", "AWS services in production", "Web · iOS · Android"],
    workEyebrow: "Selected work",
    workTitle: "A few examples from work and personal projects.",
    workIntro: "From customer-facing software at Qualitypool to projects I build independently.",
    case1Type: "Customer workflow · Financial services",
    case1Title: "Mortgage self-disclosure and case creation.",
    case1Problem: "The challenge",
    case1ProblemText: "Customers needed to provide information for a mortgage application. The submitted details also needed to reach the existing case-management workflow.",
    case1Build: "My contribution",
    case1BuildText: "A Next.js self-disclosure flow connected to Europace through its API, with Node.js services, AWS ECS/Fargate, DynamoDB and Cognito behind it.",
    case1Result: "Delivered",
    case1ResultText: "A customer flow connected to automatic case creation in Europace, running on AWS infrastructure I help maintain.",
    case2Type: "Independent product · Mobile and web",
    case2Title: "A shared foundation for mobile and web.",
    case2Problem: "The challenge",
    case2ProblemText: "A new product needed to work across devices, protect user data, and support media and subscriptions without splitting into disconnected systems.",
    case2Build: "What I built",
    case2BuildText: "A React Native app and Next.js web app sharing a PostgreSQL backend, with row-level security, signed media delivery, social sign-in and subscription flows.",
    case2Result: "Delivered",
    case2ResultText: "A shared product foundation, infrastructure as code and automated builds to TestFlight.",
    case3Type: "Independent project · Bilingual publishing",
    case3Title: "Step-by-step guides for practical AI tasks.",
    case3Problem: "The challenge",
    case3ProblemText: "People are curious about AI, but getting a useful result can feel like a technical project before they even begin.",
    case3Build: "What I built",
    case3BuildText: "A bilingual Next.js site that walks readers through real tasks in small, understandable steps, starting with publishing a website.",
    case3Result: "Explore the project",
    case3ResultText: "DIY with AI — practical guides in German and English.",
    approachEyebrow: "How I work",
    approachTitle: "How I approach a task.",
    approachIntro: "I try to understand the existing workflow before changing it. Then I work in small steps, check assumptions with the people involved, and include operation and maintenance in the design.",
    approach1Title: "Understand the workflow",
    approach1Text: "I ask how the work happens today, who uses the software, and what constraints the team already has.",
    approach2Title: "Make the connections clear",
    approach2Text: "I work across interfaces, APIs, data, cloud infrastructure and integrations when a feature spans those areas.",
    approach3Title: "Include the operating work",
    approach3Text: "Access, deployment, monitoring and maintenance shape how I build and release a feature.",
    aboutEyebrow: "A bit about me",
    aboutTitle: "A software engineer who likes understanding the whole system.",
    aboutText: "I trained as an industrial mechanic before moving into software. I still like understanding how the parts fit together, whether I’m integrating a partner API or working through how a team will maintain a feature.",
    stackLabel: "Tools I reach for",
    stack: "TypeScript · React · Next.js · React Native · Node.js · AWS CDK · ECS/Fargate · DynamoDB · Cognito · PostgreSQL",
    cvCta: "Read my full CV",
    contactEyebrow: "Contact",
    contactTitle: "If this work sounds relevant, get in touch.",
    contactText: "I’m open to software engineering roles, especially involving TypeScript, AWS or React Native. I’m happy to hear what your team is working on.",
    emailCta: "Write to me",
    availability: "Open to a new role · Remote or hybrid · Düsseldorf area",
    cvLabel: "Full experience, education and skills",
  },
  de: {
    navWork: "Ausgewählte Arbeit",
    navAbout: "Arbeitsweise",
    navCv: "Lebenslauf",
    eyebrow: "Softwareentwickler · Ratingen",
    title: "Hallo, ich bin Vasili.",
    intro: "Bei Qualitypool entwickle und betreibe ich Software für die Baufinanzierung. Daneben habe ich ein eigenes Produkt für iOS, Android und das Web entwickelt.",
    workCta: "Ausgewählte Arbeit ansehen",
    contactCta: "Kontakt aufnehmen",
    proof: ["Softwareentwicklung seit 2019", "AWS-Services im Produktivbetrieb", "Web · iOS · Android"],
    workEyebrow: "Ausgewählte Arbeit",
    workTitle: "Einige Beispiele aus Beruf und eigenen Projekten.",
    workIntro: "Von Kundenanwendungen bei Qualitypool bis zu Projekten, die ich eigenständig entwickle.",
    case1Type: "Kundenprozess · Finanzdienstleistungen",
    case1Title: "Selbstauskunft und Vorgangsanlage in der Baufinanzierung.",
    case1Problem: "Die Aufgabe",
    case1ProblemText: "Kunden sollten Angaben für eine Baufinanzierung einreichen können. Die Daten mussten außerdem in den bestehenden Vorgangsablauf gelangen.",
    case1Build: "Mein Beitrag",
    case1BuildText: "Ein digitaler Selbstauskunft-Prozess mit Next.js und Anbindung an Europace über dessen API, ergänzt um Node.js-Services, AWS ECS/Fargate, DynamoDB und Cognito.",
    case1Result: "Umgesetzt",
    case1ResultText: "Ein Kundenprozess mit automatischer Vorgangsanlage in Europace, betrieben auf AWS-Infrastruktur, die ich mitbetreue.",
    case2Type: "Eigenes Produkt · Mobile und Web",
    case2Title: "Eine gemeinsame Grundlage für Mobile und Web.",
    case2Problem: "Die Aufgabe",
    case2ProblemText: "Ein neues Produkt sollte auf verschiedenen Geräten funktionieren, Nutzerdaten schützen und Medien sowie Abos unterstützen, ohne in getrennte Systeme zu zerfallen.",
    case2Build: "Mein Beitrag",
    case2BuildText: "Eine React-Native-App und Next.js-Web-App mit gemeinsamem PostgreSQL-Backend, Row-Level Security, signierter Medienauslieferung, Social Login und Abo-Abläufen.",
    case2Result: "Umgesetzt",
    case2ResultText: "Eine gemeinsame Produktbasis, Infrastructure as Code und automatisierte Builds nach TestFlight.",
    case3Type: "Eigenes Projekt · Zweisprachige Inhalte",
    case3Title: "Schritt-für-Schritt-Anleitungen für praktische KI-Aufgaben.",
    case3Problem: "Die Aufgabe",
    case3ProblemText: "Viele interessieren sich für KI. Ein brauchbares Ergebnis zu erzielen, fühlt sich aber oft schon vor dem Start wie ein Technikprojekt an.",
    case3Build: "Mein Beitrag",
    case3BuildText: "Eine zweisprachige Next.js-Website, die reale Aufgaben in kleinen, verständlichen Schritten erklärt – beginnend mit dem Veröffentlichen einer Website.",
    case3Result: "Projekt ansehen",
    case3ResultText: "DIY with AI – praktische Anleitungen auf Deutsch und Englisch.",
    approachEyebrow: "Arbeitsweise",
    approachTitle: "So gehe ich an Aufgaben heran.",
    approachIntro: "Ich versuche zuerst, den bestehenden Ablauf zu verstehen. Dann arbeite ich in kleinen Schritten, prüfe Annahmen mit den Beteiligten und beziehe Betrieb und Wartung in den Entwurf ein.",
    approach1Title: "Den Ablauf verstehen",
    approach1Text: "Ich frage, wie die Arbeit heute aussieht, wer die Software nutzt und welche Rahmenbedingungen das Team hat.",
    approach2Title: "Verbindungen sichtbar machen",
    approach2Text: "Wenn ein Feature mehrere Bereiche berührt, arbeite ich an Oberflächen, APIs, Daten, Cloud-Infrastruktur und Integrationen.",
    approach3Title: "Betrieb mit einbeziehen",
    approach3Text: "Zugriffe, Deployment, Monitoring und Wartung beeinflussen, wie ich ein Feature entwickle und ausliefere.",
    aboutEyebrow: "Über mich",
    aboutTitle: "Ein Softwareentwickler, der gern das ganze System versteht.",
    aboutText: "Bevor ich in die Softwareentwicklung gewechselt bin, habe ich Industriemechaniker gelernt. Mich interessiert bis heute, wie die Teile zusammenspielen – etwa wenn ich eine Partner-API anbinde oder mit einem Team kläre, wie es eine Funktion später betreibt.",
    stackLabel: "Technologien, mit denen ich arbeite",
    stack: "TypeScript · React · Next.js · React Native · Node.js · AWS CDK · ECS/Fargate · DynamoDB · Cognito · PostgreSQL",
    cvCta: "Vollständigen Lebenslauf ansehen",
    contactEyebrow: "Kontakt",
    contactTitle: "Wenn meine Erfahrung passt, freue ich mich über eine Nachricht.",
    contactText: "Ich bin offen für neue Rollen in der Softwareentwicklung, besonders mit TypeScript, AWS oder React Native. Erzähl mir gern, woran dein Team arbeitet.",
    emailCta: "E-Mail schreiben",
    availability: "Offen für eine neue Stelle · Remote oder hybrid · Raum Düsseldorf",
    cvLabel: "Berufserfahrung, Ausbildung und Kenntnisse",
  },
} as const;

export function Portfolio({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="portfolio-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span />{text.eyebrow}</p>
            <h1 id="portfolio-title" data-fixable data-mini-target="hero">{text.title}</h1>
            <p className={styles.intro}>{text.intro}</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#work">{text.workCta}<span aria-hidden="true"> ↘</span></a>
              <a className={styles.textLink} href={`mailto:${profile.email}`}>{text.contactCta}<span aria-hidden="true"> ↗</span></a>
            </div>
          </div>
          <WorkflowDemo locale={locale} />
          <ul className={styles.proof} aria-label={locale === "de" ? "Auf einen Blick" : "At a glance"}>
            {text.proof.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section id="work" className={`container ${styles.work} ${styles.section}`}>
        <div className={styles.sectionIntro}>

          <h2 data-fixable>{text.workEyebrow}</h2>

        </div>
        <article className={`${styles.case} ${styles.caseInk}`}>
          <div className={styles.caseTop}><p>{text.case1Type}</p><b>QUALITYPOOL</b></div>
          <h3 data-fixable>{text.case1Title}</h3>
          <div className={styles.caseVisual}><WorkflowIllustration locale={locale} /></div>
          <p className={styles.caseSummary}>{text.case1ResultText}</p>
            <details className={styles.projectNotes}>
              <summary>{text.case1Build}</summary>
              <p>{text.case1BuildText}</p>
            </details>
          <div className={styles.tech}><span>Next.js</span><span>Node.js</span><span>Europace API</span><span>AWS</span><span>DynamoDB</span><span>Cognito</span></div>
        </article>
        <div className={styles.casePair}>
          <article className={`${styles.case} ${styles.caseSurface}`}>
            <div className={styles.caseTop}><p>{text.case2Type}</p></div>
            <h3 data-fixable>{text.case2Title}</h3>
            <div className={styles.caseVisual} data-fixable data-mini-target="product"><ProductIllustration locale={locale} /></div>
            <p className={styles.caseSummary}>{text.case2ResultText}</p>
            <details className={styles.projectNotes}>
              <summary>{text.case2Build}</summary>
              <p>{text.case2BuildText}</p>
            </details>
            <div className={styles.tech}><span>React Native</span><span>Next.js</span><span>PostgreSQL</span><span>AWS CDK</span></div>
          </article>
          <article className={`${styles.case} ${styles.casePop}`}>
            <div className={styles.caseTop}><p>{text.case3Type}</p><b>DIY WITH AI</b></div>
            <h3 data-fixable>{text.case3Title}</h3>
            <div className={styles.caseVisual} data-fixable data-mini-target="guides"><GuideIllustration locale={locale} /></div>
            <p className={styles.caseSummary}>{text.case3ResultText}</p>
            <details className={styles.projectNotes}>
              <summary>{text.case3Build}</summary>
              <p>{text.case3BuildText}</p>
            </details>
            <a className={styles.caseLink} href={`https://diywithai.cekask.in/${locale}`} target="_blank" rel="noopener noreferrer">diywithai.cekask.in <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section id="approach" className={styles.approach}>
        <div className={`container ${styles.approachInner}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.kicker}>{text.approachEyebrow}</p>
            <h2 data-fixable data-mini-target="approach">{text.approachTitle}</h2>
            <p>{text.approachIntro}</p>
          </div>
          <div className={styles.steps} data-fixable>
            {[text.approach1Title, text.approach2Title, text.approach3Title].map((title, index) => <article className={styles.step} key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{[text.approach1Text, text.approach2Text, text.approach3Text][index]}</p></div></article>)}
          </div>
        </div>
      </section>

      <section id="about" className={`container ${styles.about} ${styles.section}`}>
        <Image
          className={styles.aboutPortrait}
          src={profile.portrait.src}
          alt={locale === "de" ? "Porträt von Vasili Cekaskin" : "Portrait of Vasili Cekaskin"}
          width={profile.portrait.width}
          height={profile.portrait.height}
          sizes="(max-width: 896px) 192px, 288px"
        />
        <div className={styles.aboutCopy}>
          <p className={styles.kicker}>{text.aboutEyebrow}</p>
          <h2 data-fixable data-mini-target="about">{text.aboutTitle}</h2>
          <p className={styles.aboutText}>{text.aboutText}</p>
          <p className={styles.stackLabel}>{text.stackLabel}</p>
          <p className={styles.stack}>{text.stack}</p>
          <a className={styles.textLink} href={`/${locale}/cv`}>{text.cvCta}<span aria-hidden="true"> ↗</span></a>
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={`container ${styles.contactInner}`}>
          <div><p className={styles.kicker}>{text.contactEyebrow}</p><h2 data-fixable data-mini-target="contact">{text.contactTitle}</h2><p>{text.contactText}</p><span className={styles.availability}><span className={styles.noteDot} />{text.availability}</span></div>
          <a className={styles.contactButton} href={`mailto:${profile.email}`}>{text.emailCta}<span aria-hidden="true"> ↗</span></a>
        </div>
      </section>
    </div>
  );
}
