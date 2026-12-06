"use client";

import { useState } from "react";
import { demoCopy, workflows } from "@/content/workflow-demo";
import type { Locale } from "@/i18n/config";
import styles from "./WorkflowDemo.module.css";

type Run = "success" | "failure";

export function WorkflowDemo({ locale }: { locale: Locale }) {
  const [workflowIndex, setWorkflowIndex] = useState(0);
  const [run, setRun] = useState<Run | null>(null);
  const [selected, setSelected] = useState(0);
  const text = demoCopy[locale];
  const language = locale === "de" ? 1 : 0;
  const workflow = workflows[workflowIndex];
  const failureIndex = workflow.events.findIndex((event) => event.operation === workflow.failureEvent.operation);
  const detail = run === "failure" && selected === failureIndex ? workflow.failureEvent : workflow.events[selected];

  function chooseWorkflow(index: number) {
    if (index === workflowIndex) return;
    setWorkflowIndex(index);
    setRun(null);
    setSelected(0);
  }

  function runExample(outcome: Run) {
    setRun(outcome);
    setSelected(outcome === "failure" ? failureIndex : workflow.events.length - 1);
  }

  return (
    <section className={styles.demo} aria-labelledby="workflow-demo-title">
      <header className={styles.header}>
        <h2 id="workflow-demo-title">{text.title}</h2>
        <p>{text.disclosure}</p>
      </header>
      <div className={styles.workflows} role="group" aria-label={text.choose}>
        {workflows.map(({ id, label }, index) => (
          <button key={id} type="button" aria-pressed={workflowIndex === index} onClick={() => chooseWorkflow(index)}>
            {label[language]}
          </button>
        ))}
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => runExample("success")}><span aria-hidden="true">▸</span> {workflow.action[language]}</button>
        <button type="button" onClick={() => runExample("failure")}>{workflow.failureAction[language]}</button>
      </div>
      <div className={styles.body}>
        <ol className={styles.trace} aria-label={text.inspect}>
          {workflow.events.map((event, index) => {
            const failed = run === "failure" && index === failureIndex;
            const skipped = run === "failure" && index > failureIndex;
            const status = failed ? workflow.failureEvent.status : event.status;
            return (
              <li key={event.operation}>
                <button type="button" disabled={!run || skipped} aria-pressed={!!run && selected === index} onClick={() => setSelected(index)}>
                  <span className={styles.node} data-state={failed ? "error" : run && !skipped ? "done" : "waiting"} />
                  <span className={styles.system}><strong>{event.system}</strong><code>{event.operation}</code></span>
                  <span className={styles.status} data-error={failed}>{skipped ? text.skipped : run ? status : "·"}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className={styles.inspector}>
          <p className={styles.result} role="status" data-error={run === "failure"}>
            {run ? workflow[run][language] : text.pending}
          </p>
          {run && <pre>{JSON.stringify(detail.payload, null, 2)}</pre>}
          <p>{run ? detail.note[language] : text.waiting}</p>
        </div>
      </div>
    </section>
  );
}
