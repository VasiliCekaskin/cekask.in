"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import styles from "./WalkingMiniMe.module.css";

type Phase = "idle" | "running" | "working" | "away" | "returning" | "done";

const route = [
  { selector: '[data-mini-target="hero"]', en: "introduction", de: "Einleitung" },
  { selector: '[data-mini-target="workflow"]', en: "mortgage workflow", de: "Baufinanzierungsablauf" },
  { selector: '[data-mini-target="product"]', en: "mobile and web project", de: "Mobile- und Webprojekt" },
  { selector: '[data-mini-target="guides"]', en: "AI guides", de: "KI-Anleitungen" },
  { selector: '[data-mini-target="approach"]', en: "working approach", de: "Arbeitsweise" },
  { selector: '[data-mini-target="about"]', en: "about section", de: "Über-mich-Bereich" },
  { selector: '[data-mini-target="contact"]', en: "contact section", de: "Kontaktbereich" },
] as const;

export function WalkingMiniMe({ locale }: { locale: Locale }) {
  const [position, setPosition] = useState({ left: 18, top: 500 });
  const positionRef = useRef(position);
  const [phase, setPhase] = useState<Phase>("idle");
  const [facing, setFacing] = useState<"left" | "right">("right");
  const [mission, setMission] = useState(0);
  const [destination, setDestination] = useState<string>(locale === "de" ? route[0].de : route[0].en);
  const [travelMs, setTravelMs] = useState(1400);

  useEffect(() => {
    const startPosition = { left: 18, top: window.innerHeight - 108 };
    positionRef.current = startPosition;
    setPosition(startPosition);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let actionTimer = 0;
    let activeTarget: HTMLElement | null = null;
    let currentPhase: Phase = "idle";
    let interrupting = false;
    let targetIndex = mission === 0 ? 0 : route.findIndex(({ selector }) => {
      const node = document.querySelector<HTMLElement>(selector);
      if (!node) return false;
      const rect = node.getBoundingClientRect();
      return rect.bottom > 80 && rect.top < window.innerHeight - 64;
    });
    if (targetIndex < 0) targetIndex = 0;

    const changePhase = (next: Phase) => {
      currentPhase = next;
      setPhase(next);
    };

    const isVisible = (node: HTMLElement) => {
      const rect = node.getBoundingClientRect();
      const style = window.getComputedStyle(node);
      return rect.width > 0 && rect.height > 0 && rect.bottom > 80 && rect.top < window.innerHeight - 64 && style.visibility !== "hidden";
    };

    const findVisibleTarget = (startAt: number) => {
      for (let offset = 0; offset < route.length; offset += 1) {
        const index = (startAt + offset) % route.length;
        const node = document.querySelector<HTMLElement>(route[index].selector);
        if (node && isVisible(node)) return { index, node, stop: route[index] };
      }
      return null;
    };

    const placeAt = (node: HTMLElement) => {
      const rect = node.getBoundingClientRect();
      const left = Math.max(8, Math.min(window.innerWidth - 62, rect.left + rect.width / 2 - 28));
      const top = Math.max(76, Math.min(window.innerHeight - 95, rect.top + rect.height / 2 - 32));
      const distance = Math.hypot(left - positionRef.current.left, top - positionRef.current.top);
      const duration = Math.max(850, Math.min(2200, distance / 0.55));
      setFacing(left > positionRef.current.left ? "right" : "left");
      setTravelMs(duration);
      const nextPosition = { left, top };
      positionRef.current = nextPosition;
      setPosition(nextPosition);
      return duration;
    };

    const finishWork = (node: HTMLElement) => {
      const finishes = Number(node.dataset.miniFinishes ?? "0") + 1;
      node.dataset.miniFinishes = String(finishes);
      node.dataset.miniFinish = String(((finishes - 1) % 3) + 1);
      node.dataset.miniFixed = "true";
      activeTarget = null;
      changePhase("done");
      actionTimer = window.setTimeout(visitNext, 1200);
    };

    const beginWork = (node: HTMLElement) => {
      activeTarget = node;
      changePhase("working");
      actionTimer = window.setTimeout(() => finishWork(node), 1500);
    };

    const visitNext = () => {
      if (targetIndex >= route.length) {
        targetIndex = 0;
        changePhase("idle");
        timer = window.setTimeout(visitNext, 3500);
        return;
      }

      const stop = route[targetIndex];
      const target = document.querySelector<HTMLElement>(stop.selector);
      if (!target) {
        targetIndex += 1;
        timer = window.setTimeout(visitNext, 250);
        return;
      }
      if (!isVisible(target)) {
        timer = window.setTimeout(visitNext, 900);
        return;
      }

      targetIndex += 1;
      setDestination(locale === "de" ? stop.de : stop.en);
      const duration = placeAt(target);
      changePhase("running");
      actionTimer = window.setTimeout(() => beginWork(target), duration);
    };

    const handleScroll = () => {
      if (currentPhase === "working" && activeTarget && !interrupting) {
        interrupting = true;
        window.clearTimeout(actionTimer);
        changePhase("away");

        const reenter = () => {
          const next = findVisibleTarget(targetIndex);
          if (!next) {
            actionTimer = window.setTimeout(reenter, 700);
            return;
          }
          targetIndex = (next.index + 1) % route.length;
          setDestination(locale === "de" ? next.stop.de : next.stop.en);
          placeAt(next.node);
          changePhase("returning");
          actionTimer = window.setTimeout(() => {
            interrupting = false;
            beginWork(next.node);
          }, 650);
        };

        actionTimer = window.setTimeout(reenter, 900);
      } else if (currentPhase === "idle" || currentPhase === "done") {
        const next = findVisibleTarget(targetIndex);
        if (next) {
          targetIndex = next.index;
          changePhase("idle");
          window.clearTimeout(timer);
          timer = window.setTimeout(visitNext, 180);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    timer = window.setTimeout(visitNext, mission === 0 ? 1800 : 0);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(timer);
      window.clearTimeout(actionTimer);
    };
  }, [mission]);

  const label = phase === "working"
    ? (locale === "de" ? `Bearbeite: ${destination}` : `Working on: ${destination}`)
    : phase === "done"
      ? (locale === "de" ? `Fertig: ${destination}` : `Finished: ${destination}`)
      : phase === "away" || phase === "returning"
        ? (locale === "de" ? "Gleich wieder da" : "Back in a moment")
        : phase === "running"
        ? (locale === "de" ? `Laufe zu: ${destination}` : `Running to: ${destination}`)
        : (locale === "de" ? "Mini-Vasili die Route erneut laufen lassen" : "Let mini-Vasili run the route again");

  return (
    <div className={styles.walker} style={{ left: `${position.left}px`, top: `${position.top}px`, "--travel-duration": `${travelMs}ms` } as CSSProperties} data-facing={facing} data-phase={phase}>
      <span className={styles.bubble} role="status" aria-live="polite">{label}</span>
      <button className={styles.walkerButton} type="button" aria-label={label} title={label} onClick={() => setMission((value) => value + 1)}>
        <svg viewBox="0 0 72 88" aria-hidden="true">
          <g className={styles.body}>
            <path className={styles.backLeg} d="M26 61 24 77l-8 4 1 4h18l3-20Z" />
            <path className={styles.frontLeg} d="m42 61 4 15 9 4v5H37l-3-17Z" />
            <path className={styles.boot} d="m16 79 9-2 2 4 8 2v3H16c-3 0-3-5 0-7Zm30-1 7 1 4 4 5 1v3H40v-4Z" />
            <path className={styles.jacket} d="M23 37c-7 2-11 7-13 16l-3 14 12 4 5-12v5c7 5 18 5 26 0l2-7 5 13 12-5-7-20c-2-5-6-8-13-9Z" />
            <path className={styles.jacketSeam} d="m31 40 4 18m10-18-3 18M15 52l9 3m31-3-7 3" />
            <path className={styles.arm} d="M15 55 9 68c-1 3 2 5 5 3l8-12m38-9 5 17c1 3-3 5-5 2l-8-13" />
            <path className={styles.tattoo} d="m55 61 3 2-2 3 4 1-3 3m-6-6 3 2-2 3" />
            <path className={styles.neck} d="M31 31v10c3 4 8 4 11 0V30Z" />
            <ellipse className={styles.face} cx="36" cy="24" rx="17" ry="19" />
            <path className={styles.ear} d="M19 22c-5-3-6 5 1 7m32-7c5-3 6 5-1 7" />
            <path className={styles.cap} d="M18 20c0-12 8-18 18-18s18 7 18 18H18Zm0 0c8-2 19-1 29 1 4 1 6 3 6 5-14-2-27-2-38 0-4-1-3-5 3-6Z" />
            <path className={styles.capMark} d="M30 11h12" />
            <path className={styles.eye} d="M29 24h1m11 0h1" />
            <path className={styles.smile} d="M30 30c4 4 8 4 12 0" />
          </g>
          <g className={styles.trail}>
            <circle cx="11" cy="80" r="2" />
            <circle cx="5" cy="78" r="1.5" />
          </g>
          <g className={styles.hammer}>
            <path className={styles.handle} d="m60 37-6 30" />
            <path className={styles.hammerHead} d="m49 34 3-7 18 7-3 7-9-3-2 5-5-2 2-5Z" />
          </g>
          <g className={styles.spark}>
            <path d="M61 27v-5m6 7 4-4m-1 9h5m-8 5 4 4" />
          </g>
        </svg>
      </button>
    </div>
  );
}
