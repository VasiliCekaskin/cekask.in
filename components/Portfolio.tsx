import Image from "next/image";
import Link from "next/link";
import { getContent, profile } from "@/content";
import { work } from "@/content/work";
import type { Locale } from "@/i18n/config";
import { mailHref } from "./mailto";
import styles from "./Portfolio.module.css";

/** Selected work first, with optional detail for a closer review. */
export function Portfolio({ locale }: { locale: Locale }) {
  const text = work[locale];
  const mail = mailHref(getContent(locale).cv.mailSubject) ?? `mailto:${profile.email}`;

  return (
    <div className={`container ${styles.page}`}>
      <section className={styles.intro} aria-labelledby="portfolio-title">
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h1 id="portfolio-title">{text.title}</h1>
        <p className={styles.lead}>{text.lead}</p>
        <div className={styles.actions}>
          <a className="button" href={mail}>{text.emailCta}</a>
          <Link className="button button-secondary" href={`/${locale}/cv`}>{text.cvCta}</Link>
        </div>
        <ul className={styles.facts}>
          {text.facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
      </section>

      <section id="projects" className={styles.section} aria-labelledby="projects-title">
        <h2 id="projects-title">{text.soloTitle}</h2>
        <p className={styles.sectionIntro}>{text.soloIntro}</p>
        <ul className={styles.projects}>
          {text.projects.map((project) => (
            <li key={project.title}>
              <h3>{project.url ? <a href={project.url} target="_blank" rel="noopener noreferrer">{project.title} <span aria-hidden="true">↗</span></a> : project.title}</h3>
              <p className={styles.meta}>{project.meta}</p>
              <p>{project.text}</p>
              <details className={styles.projectDetails}>
                <summary>{locale === "de" ? "Beitrag, Entscheidungen und Stand" : "Contribution, decisions and status"}</summary>
                <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section id="approach" className={styles.section} aria-labelledby="approach-title">
        <h2 id="approach-title">{text.practicesTitle}</h2>
        <p className={styles.sectionIntro}>{text.practicesIntro}</p>
        <details className={styles.projectDetails}>
          <summary>{locale === "de" ? "Tests, Reviews und Betrieb im Detail" : "Testing, reviews and operations in detail"}</summary>
        <div className={styles.practices}>
          {text.practices.map((practice) => (
            <article key={practice.id} id={practice.id} className={styles.practice}>
              <h3>{practice.title}</h3>
              <p className={styles.principle}>{practice.principle}</p>
              <ul>{practice.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
        </details>
      </section>

      <section id="stories" className={styles.section} aria-labelledby="stories-title">
        <h2 id="stories-title">{text.storiesTitle}</h2>
        <p className={styles.sectionIntro}>{text.storiesIntro}</p>
        {text.stories.map((story) => (
          <article key={story.id} id={story.id} className={styles.story}>
            <p className={styles.tag}>{story.tag}</p>
            <h3>{story.title}</h3>
            <details className={styles.projectDetails}>
              <summary>{locale === "de" ? "Beispiel ansehen" : "Read the example"}</summary>
            <dl>
              <dt>{text.situationLabel}</dt>
              <dd>{story.situation}</dd>
              <dt>{text.actionsLabel}</dt>
              <dd><ul>{story.actions.map((action) => <li key={action}>{action}</li>)}</ul></dd>
              <dt>{story.resultLabel}</dt>
              <dd>{story.result}</dd>
            </dl>
            {story.stack && <p className={styles.stack}>{story.stack.join(" · ")}</p>}
            </details>
          </article>
        ))}
      </section>

      <section id="open-source" className={styles.section} aria-labelledby="oss-title">
        <h2 id="oss-title">{text.ossQuestion}</h2>
        {text.ossAnswer.map((paragraph) => <p key={paragraph} className={styles.sectionIntro}>{paragraph}</p>)}
      </section>

      <section id="ai" className={styles.section} aria-labelledby="ai-title">
        <h2 id="ai-title">{text.aiTitle}</h2>
        {text.aiText.map((paragraph) => <p key={paragraph} className={styles.sectionIntro}>{paragraph}</p>)}
        <div className={styles.actions}>
          <a className="button button-secondary" href={text.aiUrl} target="_blank" rel="noopener noreferrer">{text.aiCta} <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section id="about" className={`${styles.section} ${styles.about}`} aria-labelledby="about-title">
        <Image
          className={styles.portrait}
          src={profile.portrait.src}
          alt={locale === "de" ? "Porträt von Vasili Cekaskin" : "Portrait of Vasili Cekaskin"}
          width={profile.portrait.width}
          height={profile.portrait.height}
          sizes="128px"
        />
        <div>
          <h2 id="about-title">{text.aboutTitle}</h2>
          <p>{text.aboutText}</p>
        </div>
      </section>

      <section id="contact" className={styles.section} aria-labelledby="contact-title">
        <h2 id="contact-title">{text.contactTitle}</h2>
        <p className={styles.sectionIntro}>{text.contactText}</p>
        <p className={styles.meta}>{text.availability}</p>
        <div className={styles.actions}>
          <a className="button" href={mail}>{text.emailCta}</a>
          <Link className="button button-secondary" href={`/${locale}/cv`}>{text.cvCta}</Link>
        </div>
      </section>
    </div>
  );
}
