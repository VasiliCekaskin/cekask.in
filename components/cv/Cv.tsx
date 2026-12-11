import Image from "next/image";
import { AvailabilityFlag } from "@/components/AvailabilityFlag";
import { mailHref } from "@/components/mailto";
import { getContent, profile } from "@/content";
import type { CvEntry } from "@/content/types";
import type { Locale } from "@/i18n/config";
import styles from "./Cv.module.css";

/** Renders `**lead-in:**` markup from the CV content as bold text. */
function rich(text: string) {
  return text
    .split(/(\*\*[^*]+\*\*)/)
    .map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
    );
}

/** The CV page: the same content as the downloadable PDF CV, in the same order. */
export function Cv({ locale }: { locale: Locale }) {
  const { site, cv, ui } = getContent(locale);
  const mailto = mailHref(cv.mailSubject);
  const links = [profile.social.linkedin, profile.social.github].filter((l) => l.url);

  const timeline = (entries: CvEntry[]) => (
    <ol className={styles.timeline}>
      {entries.map((e) => (
        <li key={`${e.period} ${e.title}`} className={styles.entry}>
          <p className={styles.period}>{e.period}</p>
          <h3 className={styles.h3}>
            {e.url ? (
              <a href={e.url} target="_blank" rel="noopener noreferrer">
                {e.title}
                <span aria-hidden="true"> ↗</span>
                <span className="visually-hidden">{ui.newTab}</span>
              </a>
            ) : (
              e.title
            )}
          </h3>
          <p className={styles.place}>{e.place}</p>
          {e.points.length > 0 && (
            <ul className={styles.points}>
              {e.points.map((p) => (
                <li key={p}>{rich(p)}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );

  return (
    <article className={`container ${styles.cv}`} aria-labelledby="cv-name">
      <header className={styles.head}>
        <div className={styles.identity}>
          <div className={styles.photo}>
            <Image
              src={profile.portrait.src}
              alt={cv.photoAlt}
              width={profile.portrait.width}
              height={profile.portrait.height}
              // Large source: the photo is zoomed in on the face.
              sizes="36rem"
              priority
            />
          </div>
          <div className={styles.headText}>
            <p className={styles.eyebrow}>{cv.eyebrow}</p>
            <h1 id="cv-name" className={styles.name}>
              {profile.name}
            </h1>
            <p className={styles.role}>{cv.headline}</p>
          </div>
        </div>

        <div className={styles.headBar}>
          <AvailabilityFlag show={profile.openToWork} text={site.availability} />
          <div className={styles.actions}>
            {mailto && (
              <a href={mailto} className="button">
                {cv.mailButton}
              </a>
            )}
            <a href={cv.pdf.href} download className="button button-secondary">
              {cv.pdf.label}
            </a>
          </div>
        </div>
      </header>

      {/* The sidebar comes first in the source so it prints above the timeline;
          on screen CSS places it in the right column (or last, on phones). */}
      <div className={styles.grid}>
        <aside className={styles.side}>
          <section aria-labelledby="cv-contact">
            <h2 id="cv-contact" className={styles.sideH2}>
              {cv.contactTitle}
            </h2>
            <ul className={styles.list}>
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
              )}
              {profile.phone && (
                <li>
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
                </li>
              )}
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.url!} target="_blank" rel="noopener noreferrer">
                    {l.label}
                    <span className="visually-hidden">{ui.newTab}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={cv.aiLink.url} target="_blank" rel="noopener noreferrer">
                  {cv.aiLink.label}
                  <span className="visually-hidden">{ui.newTab}</span>
                </a>
              </li>
              <li>{site.location}</li>
            </ul>
          </section>

          <section aria-labelledby="cv-skills">
            <h2 id="cv-skills" className={styles.sideH2}>
              {cv.skillsTitle}
            </h2>
            {cv.skills.map((g) => (
              <div key={g.group} className={styles.skillGroup}>
                <h3 className={styles.h4}>{g.group}</h3>
                <ul className={styles.tags}>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="cv-languages">
            <h2 id="cv-languages" className={styles.sideH2}>
              {cv.languagesTitle}
            </h2>
            <ul className={styles.tags}>
              {cv.languages.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </section>
        </aside>

        <div className={styles.main}>
          <section aria-labelledby="cv-profile" className={styles.section}>
            <h2 id="cv-profile" className={styles.h2}>
              {cv.summaryTitle}
            </h2>
            <div>
              {cv.summary.map((p, i) => (
                <p key={p} className={i === 0 ? styles.lead : styles.p}>
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="cv-projects" className={styles.section}>
            <h2 id="cv-projects" className={styles.h2}>
              {cv.projectsTitle}
            </h2>
            {timeline(cv.projects)}
          </section>

          <section aria-labelledby="cv-experience" className={styles.section}>
            <h2 id="cv-experience" className={styles.h2}>
              {cv.experienceTitle}
            </h2>
            {timeline(cv.experience)}
          </section>

          <section aria-labelledby="cv-education" className={styles.section}>
            <h2 id="cv-education" className={styles.h2}>
              {cv.educationTitle}
            </h2>
            {timeline(cv.education)}
          </section>
        </div>
      </div>
    </article>
  );
}
