import type { Locale } from "@/i18n/config";

type Note = readonly [en: string, de: string];
type TraceEvent = {
  system: string;
  operation: string;
  status: string;
  payload: Record<string, string | number | boolean>;
  note: Note;
};

type Workflow = {
  id: string;
  label: Note;
  action: Note;
  failureAction: Note;
  success: Note;
  failure: Note;
  events: TraceEvent[];
  failureEvent: TraceEvent;
};

export const workflows: Workflow[] = [
  {
    id: "mortgage",
    label: ["Mortgage", "Baufinanzierung"],
    action: ["Send a sample application", "Beispielantrag senden"],
    failureAction: ["Simulate a timeout", "Timeout simulieren"],
    success: ["Case DEMO-1042 created", "Vorgang DEMO-1042 angelegt"],
    failure: ["Application saved · case status unknown", "Antrag gespeichert · Vorgangsstatus unklar"],
    events: [
      { system: "Next.js", operation: "application.submit", status: "202", payload: { submissionId: "DEMO-1042", amountEur: 280000 }, note: ["The form sends the application with a reference the service can use to recognize a repeat submission.", "Das Formular sendet den Antrag mit einer Referenz, an der der Dienst eine erneute Einreichung erkennen kann."] },
      { system: "AWS / DynamoDB", operation: "application.save", status: "OK", payload: { submissionId: "DEMO-1042", state: "pending_case" }, note: ["Save the submission before calling the external API, so the two steps can be tracked separately.", "Der Antrag wird vor dem externen API-Aufruf gespeichert. So bleiben beide Schritte getrennt nachvollziehbar."] },
      { system: "Europace", operation: "case.create", status: "201", payload: { caseId: "DEMO-1042", state: "created" }, note: ["The external API returns a case reference that can be linked back to the original submission.", "Die externe API liefert eine Vorgangsreferenz, die sich dem ursprünglichen Antrag zuordnen lässt."] },
    ],
    failureEvent: { system: "Europace", operation: "case.create", status: "TIMEOUT", payload: { submissionId: "DEMO-1042", state: "needs_reconciliation" }, note: ["A timeout leaves the outcome unknown. Check the partner system for an existing case before submitting again, to avoid a duplicate.", "Nach einem Timeout ist der Ausgang unklar. Vor einem erneuten Versuch im Partnersystem nach einem bestehenden Vorgang suchen, um Duplikate zu vermeiden."] },
  },
  {
    id: "media",
    label: ["Private media", "Private Medien"],
    action: ["Open a private clip", "Privaten Clip öffnen"],
    failureAction: ["Try as a different user", "Als anderer Nutzer versuchen"],
    success: ["Clip ready to play", "Clip kann abgespielt werden"],
    failure: ["Access denied · no link issued", "Zugriff verweigert · kein Link erstellt"],
    events: [
      { system: "React Native", operation: "media.open", status: "REQUEST", payload: { clipId: "DEMO-17" }, note: ["The app asks for access using a clip ID. The service derives the viewer’s identity from the session.", "Die App fragt mit der Clip-ID nach Zugriff. Der Dienst ermittelt die Identität aus der Sitzung."] },
      { system: "PostgreSQL", operation: "media.authorize", status: "ALLOW", payload: { clipId: "DEMO-17", permitted: true }, note: ["The web and mobile apps use the same database access rules.", "Web- und Mobile-App verwenden dieselben Zugriffsregeln in der Datenbank."] },
      { system: "CloudFront", operation: "media.sign", status: "OK", payload: { clipId: "DEMO-17", expiresInSeconds: 60 }, note: ["Once access is confirmed, the service issues a short-lived URL for the private object.", "Nach der Zugriffsprüfung stellt der Dienst eine kurzlebige URL für die private Datei aus."] },
    ],
    failureEvent: { system: "PostgreSQL", operation: "media.authorize", status: "DENIED", payload: { clipId: "DEMO-17", viewerId: "DEMO-OTHER", permitted: false }, note: ["The access check stops the request before the service issues a signed URL.", "Die Zugriffsprüfung stoppt die Anfrage, bevor der Dienst eine signierte URL erstellt."] },
  },
  {
    id: "release",
    label: ["iOS release", "iOS-Release"],
    action: ["Build a sample release", "Beispielrelease bauen"],
    failureAction: ["Simulate a failed check", "Fehlgeschlagene Prüfung simulieren"],
    success: ["Build submitted to TestFlight", "Build an TestFlight übermittelt"],
    failure: ["Release stopped before build", "Release vor dem Build gestoppt"],
    events: [
      { system: "GitHub Actions", operation: "checks.run", status: "PASS", payload: { commit: "demo-7f4", checks: "passed" }, note: ["The workflow verifies the commit before handing it to the build service.", "Der Workflow prüft den Commit vor der Übergabe an den Build-Dienst."] },
      { system: "Expo EAS", operation: "ios.build", status: "OK", payload: { commit: "demo-7f4", build: 42, profile: "production" }, note: ["The build service packages and signs the iOS app for distribution.", "Der Build-Dienst paketiert und signiert die iOS-App für die Verteilung."] },
      { system: "TestFlight", operation: "build.submit", status: "SUBMITTED", payload: { build: 42, state: "processing" }, note: ["The upload is accepted for processing. Tester availability is a separate step.", "Der Upload wird zur Verarbeitung angenommen. Die Freigabe für Testpersonen erfolgt separat."] },
    ],
    failureEvent: { system: "GitHub Actions", operation: "checks.run", status: "FAILED", payload: { commit: "demo-7f4", checks: "failed" }, note: ["A failed check stops the pipeline before it creates or uploads an artifact.", "Eine fehlgeschlagene Prüfung stoppt die Pipeline, bevor ein Build erstellt oder hochgeladen wird."] },
  },
];

export const demoCopy = {
  en: { title: "Follow the request", disclosure: "Simulation · sample data", choose: "Choose a workflow", inspect: "Inspect a step", waiting: "Run the example to inspect what each system receives and returns.", pending: "Ready", skipped: "Skipped" },
  de: { title: "Eine Anfrage verfolgen", disclosure: "Simulation · Beispieldaten", choose: "Ablauf auswählen", inspect: "Schritt untersuchen", waiting: "Starte das Beispiel, um zu sehen, welche Daten die Systeme empfangen und zurückgeben.", pending: "Bereit", skipped: "Übersprungen" },
} satisfies Record<Locale, Record<string, string>>;
