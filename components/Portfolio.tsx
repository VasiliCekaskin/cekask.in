import Image from "next/image";
import Link from "next/link";
import { getContent, profile } from "@/content";
import { work } from "@/content/work";
import type { Locale } from "@/i18n/config";
import { mailHref } from "./mailto";
import { rich } from "./rich";
import styles from "./Portfolio.module.css";

/**
 * The home page, ordered for a recruiter's first two minutes: who, what and
 * where at a glance; the strongest proof (featured project); experience and
 * skills straight from the CV; then how I work, in as much depth as wanted.
 */
export function Portfolio({ locale }: { locale: Locale }) {
  const text = work[locale];
  const { cv, ui } = getContent(locale);
  const mail = mailHref(cv.mailSubject) ?? `mailto:${profile.email}`;
  const social = [profile.social.linkedin, profile.social.github].filter((l) => l.url);
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  const newTab = <span className="visually-hidden">{ui.newTab}</span>;

  return (
    <div className={`container ${styles.page}`}>
      <section className={styles.intro} aria-labelledby="portfolio-title">
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h1 id="portfolio-title">{text.title}</h1>
        <p className={styles.lead}>{text.lead}</p>
        <div className={styles.actions}>
          <a className="button" href={cv.pdf.href} download>
            {text.pdfCta}
          </a>
          <a className="button button-secondary" href={mail}>
            {text.emailCta}
          </a>
          <Link className="button button-secondary" href={`/${locale}/cv`}>
            {text.cvCta}
          </Link>
        </div>
        <dl className={styles.quickFacts} aria-label={text.factsLabel}>
          {text.quickFacts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        {social.length > 0 && (
          <p className={styles.socialLine}>
            {social.map((l, i) => (
              <span key={l.label}>
                {i > 0 && " · "}
                <a href={l.url!} {...external}>
                  {l.label}
                  {newTab}
                </a>
              </span>
            ))}
          </p>
        )}
      </section>

      <section id="project" className={styles.section} aria-labelledby="project-title">
        <h2 id="project-title">{text.featuredTitle}</h2>
        <article className={styles.featured}>
          <h3>{text.featured.title}</h3>
          <p className={styles.meta}>{text.featured.meta}</p>
          <p className={styles.featuredSummary}>{text.featured.summary}</p>
          <h4>{text.featured.highlightsTitle}</h4>
          <ul>
            {text.featured.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className={styles.actions}>
            {text.featured.links.map((l, i) => (
              <a key={l.url} className={i === 0 ? "button" : "button button-secondary"} href={l.url} {...external}>
                {l.label} <span aria-hidden="true">↗</span>
                {newTab}
              </a>
            ))}
          </div>
        </article>
      </section>

      <section id="experience" className={styles.section} aria-labelledby="experience-title">
        <h2 id="experience-title">{text.experienceTitle}</h2>
        <p className={styles.sectionIntro}>{text.experienceIntro}</p>
        <ol className={styles.jobs}>
          {cv.experience.map((job) => (
            <li key={job.title}>
              <div className={styles.jobHead}>
                <h3>{job.title}</h3>
                <p className={styles.period}>{job.period}</p>
              </div>
              <p className={styles.meta}>{job.place}</p>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{rich(p)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <h3 className={styles.subhead}>{cv.educationTitle}</h3>
        <ul className={styles.education}>
          {cv.education.map((e) => (
            <li key={e.title}>
              <span>
                <strong>{e.title}</strong> · {e.place}
              </span>
              <span className={styles.period}>{e.period}</span>
            </li>
          ))}
        </ul>
        <p className={styles.more}>
          <Link href={`/${locale}/cv`}>{text.experienceMore} →</Link>
        </p>
      </section>

      <section id="skills" className={styles.section} aria-labelledby="skills-title">
        <h2 id="skills-title">{text.skillsTitle}</h2>
        {cv.skills.map((group) => (
          <div key={group.group} className={styles.skillGroup}>
            <h3>{group.group}</h3>
            <ul className={styles.tags}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className={styles.skillGroup}>
          <h3>{cv.languagesTitle}</h3>
          <ul className={styles.tags}>
            {cv.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="approach" className={styles.section} aria-labelledby="approach-title">
        <h2 id="approach-title">{text.practicesTitle}</h2>
        <p className={styles.sectionIntro}>{text.practicesIntro}</p>
        <details className={styles.projectDetails}>
          <summary>{text.practicesSummary}</summary>
          <div className={styles.practices}>
            {text.practices.map((practice) => (
              <article key={practice.id} id={practice.id} className={styles.practice}>
                <h3>{practice.title}</h3>
                <p className={styles.principle}>{practice.principle}</p>
                <ul>
                  {practice.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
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
              <summary>{text.storiesSummary}</summary>
              <dl>
                <dt>{text.situationLabel}</dt>
                <dd>{story.situation}</dd>
                <dt>{text.actionsLabel}</dt>
                <dd>
                  <ul>
                    {story.actions.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ul>
                </dd>
                <dt>{story.resultLabel}</dt>
                <dd>{story.result}</dd>
              </dl>
              {story.stack && <p className={styles.stack}>{story.stack.join(" · ")}</p>}
            </details>
          </article>
        ))}
      </section>

      <section id="ai" className={styles.section} aria-labelledby="ai-title">
        <h2 id="ai-title">{text.aiTitle}</h2>
        {text.aiText.map((paragraph) => (
          <p key={paragraph} className={styles.sectionIntro}>
            {paragraph}
          </p>
        ))}
        <div className={styles.actions}>
          <a className="button button-secondary" href={text.aiUrl} {...external}>
            {text.aiCta} <span aria-hidden="true">↗</span>
            {newTab}
          </a>
        </div>
      </section>

      <section id="more" className={styles.section} aria-labelledby="more-title">
        <h2 id="more-title">{text.moreTitle}</h2>
        <p className={styles.sectionIntro}>{text.moreIntro}</p>
        <ul className={styles.projects}>
          {text.projects.map((project) => (
            <li key={project.title}>
              <h3>
                {project.url ? (
                  <a href={project.url} {...external}>
                    {project.title} <span aria-hidden="true">↗</span>
                    {newTab}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className={styles.meta}>{project.meta}</p>
              <p>{project.text}</p>
              <details className={styles.projectDetails}>
                <summary>{text.detailsSummary}</summary>
                <ul>
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className={`${styles.section} ${styles.about}`} aria-labelledby="about-title">
        <Image
          className={styles.portrait}
          src={profile.portrait.src}
          alt={cv.photoAlt}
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
          <a className="button" href={mail}>
            {text.emailCta}
          </a>
          <a className="button button-secondary" href={cv.pdf.href} download>
            {text.pdfCta}
          </a>
        </div>
      </section>
    </div>
  );
}
