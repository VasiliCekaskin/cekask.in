import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getContent, profile } from "@/content";
import { work } from "@/content/work";
import type { Locale } from "@/i18n/config";
import { ArrowUpRightIcon, DownloadIcon, GitHubIcon, MailIcon, PinIcon } from "./icons";
import { mailHref } from "./mailto";
import { ProjectIllustration } from "./ProjectIllustration";
import { rich } from "./rich";
import { SocialLinks } from "./SocialLinks";
import styles from "./Portfolio.module.css";

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section className={styles.section} aria-labelledby={`${id}-title`} id={id}>
      <div>
        <h2 id={`${id}-title`}>{title}</h2>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className={styles.points}>
      {items.map((point) => <li key={point}>{rich(point)}</li>)}
    </ul>
  );
}

export function Portfolio({ locale }: { locale: Locale }) {
  const text = work[locale];
  const { cv, ui, site } = getContent(locale);
  const { featured } = text;
  const mail = mailHref(cv.mailSubject);
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  const newTab = <span className="visually-hidden">{ui.newTab}</span>;
  const download = (
    <a className="button" href={cv.pdf.href} download aria-label={cv.pdf.label}>
      <DownloadIcon /> {text.pdfCta}
    </a>
  );

  return (
    <div className={`container ${styles.page}`}>
      <section className={styles.hero} aria-labelledby="portfolio-title">
        <div className={styles.bio}>
          <div className={styles.byline}>
            {profile.openToWork && <span className={styles.status}>{site.availability.headline}</span>}
            <span className={styles.location}><PinIcon size={16} />{site.location}</span>
          </div>
          <h1 id="portfolio-title">{profile.name}</h1>
          <p className={styles.role}>{site.role} <span>{text.focus}</span></p>
          <p className={styles.lead}>{text.lead}</p>
          <div className={styles.actions}>
            {download}
            {mail && (
              <a className="button button-secondary" href={mail}>
                <MailIcon />
                <span className={styles.long}>{ui.mailNav.label}</span>
                <span className={styles.short}>{ui.mailNav.short}</span>
              </a>
            )}
            <SocialLinks locale={locale} className={styles.socials} />
          </div>
        </div>
        <div className={styles.portrait}>
          <Image
            src={profile.portrait.src}
            width={profile.portrait.width}
            height={profile.portrait.height}
            alt={cv.photoAlt}
            sizes="(max-width: 720px) 260px, (max-width: 1100px) 44vw, 460px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      <section id="project" className={styles.featured} aria-labelledby="project-title">
        <div className={styles.projectText}>
          <p className={styles.eyebrow}>{text.featuredTitle}</p>
          <h2 id="project-title">{featured.title}</h2>
          <p>{featured.summary}</p>
          <ul role="list" className={styles.stack}>
            {featured.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className={styles.links}>
            {featured.links.slice(0, 2).map((link, index) => (
              <a className={styles.textLink} key={link.url} href={link.url} {...external}>
                {index === 1 && <GitHubIcon size={17} />}{link.label}<ArrowUpRightIcon size={17} />{newTab}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.visual}><ProjectIllustration /></div>
        <details className={styles.engineering}>
          <summary>{featured.highlightsTitle}</summary>
          <div className={styles.detailBody}>
            <p className={styles.meta}>{featured.meta}</p>
            <Points items={featured.highlights} />
            {featured.links.slice(2).map((link) => (
              <a key={link.url} className={styles.textLink} href={link.url} {...external}>
                {link.label} <ArrowUpRightIcon size={17} />{newTab}
              </a>
            ))}
          </div>
        </details>
      </section>

      <Section id="experience" title={text.experienceTitle} intro={text.experienceIntro}>
        {cv.experience.map((job) => (
          <article className={styles.job} key={job.title}>
            <p className={styles.period}>{job.period}</p>
            <h3>{job.title}</h3>
            <p className={styles.meta}>{job.place}</p>
            <details className={styles.extra}>
              <summary>{text.jobDetails}</summary>
              <Points items={job.points} />
            </details>
          </article>
        ))}
        <details className={styles.row}>
          <summary>{cv.educationTitle}</summary>
          {cv.education.map((entry) => (
            <div key={entry.title} className={styles.education}>
              <p className={styles.period}>{entry.period}</p>
              <h3>{entry.title}</h3>
              <p className={styles.meta}>{entry.place}</p>
            </div>
          ))}
        </details>
        <Link className={styles.textLink} href={`/${locale}/cv`}>{text.cvCta} <span aria-hidden="true">→</span></Link>
      </Section>

      <Section id="skills" title={text.skillsTitle}>
        {[...cv.skills, { group: cv.languagesTitle, items: cv.languages }].map(({ group, items }) => (
          <div className={styles.skillGroup} key={group}>
            <h3>{group}</h3>
            <p>{items.join(" · ")}</p>
          </div>
        ))}
      </Section>

      <Section id="approach" title={text.practicesTitle} intro={text.practicesIntro}>
        {text.practices.map((practice) => (
          <details key={practice.id} id={practice.id} className={styles.row}>
            <summary>{practice.title}</summary>
            <div className={styles.detailBody}>
              <p>{practice.principle}</p>
              <Points items={practice.points} />
            </div>
          </details>
        ))}
      </Section>

      <Section id="stories" title={text.storiesTitle} intro={text.storiesIntro}>
        {text.stories.map((story) => (
          <details key={story.id} id={story.id} className={styles.row}>
            <summary>
              <span><span className={styles.tag}>{story.tag}</span>{story.title}</span>
            </summary>
            <div className={styles.detailBody}>
              <dl className={styles.story}>
                <dt>{text.situationLabel}</dt>
                <dd>{story.situation}</dd>
                <dt>{text.actionsLabel}</dt>
                <dd><Points items={story.actions} /></dd>
                <dt>{story.resultLabel}</dt>
                <dd>{story.result}</dd>
              </dl>
              {story.stack && <p className={styles.meta}>{story.stack.join(" · ")}</p>}
            </div>
          </details>
        ))}
      </Section>

      <Section id="ai" title={text.aiTitle}>
        {text.aiText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <a className={styles.textLink} href={text.aiUrl} {...external}>
          {text.aiCta} <ArrowUpRightIcon size={18} />{newTab}
        </a>
      </Section>

      <Section id="more" title={text.moreTitle} intro={text.moreIntro}>
        {text.projects.map((project) => (
          <article key={project.title} className={styles.job}>
            <h3>
              {project.url ? (
                <a className={styles.textLink} href={project.url} {...external}>
                  {project.title} <ArrowUpRightIcon size={19} />{newTab}
                </a>
              ) : project.title}
            </h3>
            <p className={styles.meta}>{project.meta}</p>
            <p>{project.text}</p>
            <details className={styles.extra}>
              <summary>{text.detailsSummary}</summary>
              <Points items={project.details} />
            </details>
          </article>
        ))}
      </Section>

      <Section id="about" title={text.aboutTitle}>
        <p>{text.aboutText}</p>
      </Section>

      <section className={styles.contact} id="contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">{text.contactTitle}</h2>
          <p>{text.contactText}</p>
          {profile.openToWork && <p className={styles.status}>{site.availability.detail}</p>}
        </div>
        <div className={styles.actions}>
          {mail && <a className="button" href={mail}><MailIcon />{profile.email}</a>}
          <a className="button button-secondary" href={cv.pdf.href} download aria-label={cv.pdf.label}>
            <DownloadIcon /> {text.pdfCta}
          </a>
        </div>
      </section>
    </div>
  );
}
