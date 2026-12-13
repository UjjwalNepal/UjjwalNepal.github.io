export const samples = [
  { id: "payments", title: "How a profitable batch hides a loss", summary: "Trace a positive settlement total to a loss on one connected merchant. See what changes when a fee report arrives late." },
  { id: "ingestion", title: "Can we trust this trend?", summary: "Find a partial scoring run and repair the history without delaying new rankings." },
  { id: "sales", title: "Who owns the next conversation?", summary: "Reconcile two sources, a scheduled follow-up and a buyer’s reply in a sales pipeline." },
] as const;

export type Sample = typeof samples[number];

export const levels = ["Product", "Category", "Shop"] as const;
type Day = { day: string; present: readonly typeof levels[number][] };

export const initialDays: Day[] = [
  { day: "Mon", present: levels }, { day: "Tue", present: ["Product"] },
  { day: "Wed", present: levels }, { day: "Thu", present: ["Product", "Category"] },
  { day: "Today", present: [] },
];

export const missing = (row: Day) => levels.filter(level => !row.present.includes(level));

// Prioritise today's scores before using a pass to rebuild a historical date.
export function nextPass(days: Day[]) {
  const current = days.find(row => row.day === "Today");
  if (current && missing(current).length) return current;
  return days.find(row => missing(row).length > 0);
}

export function runPass(days: Day[]) {
  const next = nextPass(days);
  return days.map(day => day === next ? { ...day, present: levels } : day);
}

type Event = { email: string } & (
  { type: "enquiry"; source: string; owner: string } | { type: "reply" | "opt-out" }
);

export const demoRequest: Event = { type: "enquiry", email: "lee@example.com", source: "Demo request", owner: "Alex" };
export const webinar: Event = { type: "enquiry", email: "Lee@example.com", source: "Webinar", owner: "Sam" };
export const reply: Event = { type: "reply", email: demoRequest.email };
export const optOut: Event = { type: "opt-out", email: demoRequest.email };

type Contact = { owner?: string; sources: Set<string>; replied: boolean; optedOut: boolean };
export function routeLeads(events: Event[]) {
  const contacts = new Map<string, Contact>();
  for (const event of events) {
    const key = event.email.trim().toLowerCase();
    const contact: Contact = contacts.get(key) ?? { sources: new Set(), replied: false, optedOut: false };
    if (event.type === "enquiry") {
      contact.owner ??= event.owner;
      contact.sources.add(event.source);
    } else if (event.type === "reply") contact.replied = true;
    else contact.optedOut = true;
    contacts.set(key, contact);
  }
  return contacts;
}

export function nextAction(contact: Contact) {
  if (contact.optedOut) return "Do not contact";
  if (contact.replied) return "Review reply";
  return "One reminder pending";
}
