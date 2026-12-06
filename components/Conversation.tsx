"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import styles from "./Conversation.module.css";

const turns = {
  en: {
    label: "About my work",
    title: "A few things about how I work.",
    intro: "Choose a question to see a short answer.",
    questions: ["What kind of work do you enjoy?", "How do you work with a team?", "What’s outside work?"],
    answers: [
      "I tend to enjoy projects where the interface, data and services need to fit together. I’ve worked on those across web, mobile and cloud systems.",
      "I try to understand the workflow first, ask questions when something is unclear, and share changes in small steps so the team can respond.",
      "I trained as an industrial mechanic before moving into software. I still like practical projects and learning by making things work.",
    ],
    you: "YOU ASK",
    me: "VASILI",
  },
  de: {
    label: "Über meine Arbeit",
    title: "Ein paar Dinge zu meiner Arbeitsweise.",
    intro: "Wähl eine Frage für eine kurze Antwort.",
    questions: ["Welche Aufgaben magst du?", "Wie arbeitest du im Team?", "Was machst du außerhalb der Arbeit?"],
    answers: [
      "Ich arbeite gern an Aufgaben, bei denen Oberfläche, Daten und Services zusammenpassen müssen. Das habe ich bisher in Web-, Mobile- und Cloud-Systemen gemacht.",
      "Ich versuche zuerst den Ablauf zu verstehen, frage bei Unklarheiten nach und teile Änderungen in kleinen Schritten, damit das Team reagieren kann.",
      "Vor der Softwareentwicklung habe ich Industriemechaniker gelernt. Praktische Projekte und Lernen durch Ausprobieren mag ich noch immer.",
    ],
    you: "DU FRAGST",
    me: "VASILI",
  },
} as const;

export function Conversation({ locale }: { locale: Locale }) {
  const copy = turns[locale];
  const [active, setActive] = useState(0);

  return (
    <section className={`container ${styles.conversation}`} aria-labelledby="conversation-title">
      <div className={styles.sideNote}>
        <p className={styles.kicker}>{copy.label}</p>
        <h2 id="conversation-title">{copy.title}</h2>
        <p>{copy.intro}</p>
      </div>
      <div className={styles.chat}>
        <div className={styles.chatHead}><span /><span /><span /><p>{locale === "de" ? "Notiz 01 · Arbeitsweise" : "Note 01 · Working style"}</p></div>
        <div className={styles.chatBody} aria-live="polite">
          <p className={styles.label}>{copy.you}</p>
          <p className={styles.question}>{copy.questions[active]}</p>
          <p className={styles.label}>{copy.me}</p>
          <p className={styles.answer}>{copy.answers[active]}</p>
        </div>
        <div className={styles.choices} aria-label={locale === "de" ? "Frage auswählen" : "Choose a question"}>
          {copy.questions.map((question, index) => (
            <button type="button" key={question} aria-pressed={active === index} onClick={() => setActive(index)}>{question}<span aria-hidden="true"> ↗</span></button>
          ))}
        </div>
      </div>
    </section>
  );
}
