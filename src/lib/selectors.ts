import { useData } from "./data-store";
import type { Hero, Reminder, Medicine } from "@/data/types";
import { isToday, longDate, timeOnly, shortDate } from "./date-utils";

/** All reminders pending in the next N hours, sorted earliest-first. */
export function selectUpcoming(reminders: Reminder[], hoursAhead: number) {
  const now = Date.now();
  const limit = now + hoursAhead * 3_600_000;
  return reminders
    .filter((r) => r.status === "pending")
    .filter((r) => +new Date(r.dueAt) <= limit)
    .sort((a, b) => +new Date(a.dueAt) - +new Date(b.dueAt));
}

export function selectAllPending(reminders: Reminder[]) {
  return reminders
    .filter((r) => r.status === "pending")
    .sort((a, b) => +new Date(a.dueAt) - +new Date(b.dueAt));
}

/** Active medicines that still need doses. */
export function selectActiveMedicines(medicines: Medicine[]) {
  return medicines.filter((m) => m.active && m.dosesGiven < m.dosesTotal);
}

/** The Today screen's hero card, derived from current state. */
export function selectTodayHero(): Hero {
  const s = useData.getState();
  const childName = s.child?.name ?? "today";

  const activeMeds = selectActiveMedicines(s.medicines);
  const pending = selectAllPending(s.reminders);
  const next = pending[0];

  // 1. Active medicine dose — highest priority. Realistic: a sick child today.
  if (activeMeds.length > 0) {
    const m = activeMeds[0];
    return {
      kind: "active_dose",
      title: `${m.name} · dose ${m.dosesGiven + 1} of ${m.dosesTotal}`,
      body: m.notes ?? "Next dose due",
      lastGiven: m.dosesGiven > 0 ? `${m.dosesGiven} given so far` : undefined,
      action: {
        primaryLabel: "Mark given",
        primaryAction: "mark_given",
        secondaryLabel: "Snooze 30 min",
        secondaryAction: "snooze",
      },
    };
  }

  // 2. Reminder due in next 4 hours
  const dueSoon = pending.filter((r) => +new Date(r.dueAt) - Date.now() < 4 * 3_600_000);
  if (dueSoon.length > 0) {
    const r = dueSoon[0];
    return {
      kind: r.type === "medicine" ? "active_dose" : "vaccine_due",
      title: r.title,
      body: isToday(r.dueAt) ? `Due at ${timeOnly(r.dueAt)}` : `Due ${longDate(r.dueAt)}`,
      action: {
        primaryLabel: "Mark given",
        primaryAction: "mark_given",
        secondaryLabel: "Snooze 30 min",
        secondaryAction: "snooze",
        linkedReminderId: r.id,
      },
    };
  }

  // 3. First-time hero — onboarded fresh, no completion history,
  //    not yet dismissed. Shows the next vaccine framing.
  const hasCompleted = s.reminders.some((r) => r.status === "done");
  if (next && !hasCompleted && !s.firstTimeHeroDismissed) {
    return {
      kind: "first_time",
      title: `Next vaccine — ${next.title}`,
      body: `Due ${longDate(next.dueAt)}. We'll remind you 2 weeks before, 3 days before, and on the day.`,
      action: { primaryLabel: "Got it", primaryAction: "open" },
    };
  }

  // 4. Future reminder (>4h away)
  if (next) {
    return {
      kind: next.type === "vaccine" ? "vaccine_due" : "appointment",
      title: `Next: ${next.title}`,
      body: `Due ${longDate(next.dueAt)}.`,
      action: { primaryLabel: "View details", primaryAction: "open", linkedReminderId: next.id },
    };
  }

  // 5. Quiet day — nothing pending
  return {
    kind: "quiet_day",
    title: "All quiet today.",
    body: `${childName} is doing well.`,
  };
}

/** Wellness card visible? True iff last check-in is older than 7 days
 *  AND wellness isn't currently muted. */
export function selectWellnessDue(): boolean {
  const s = useData.getState();
  if (s.wellnessMutedUntil && new Date(s.wellnessMutedUntil) > new Date()) return false;
  const last = s.wellnessCheckins[s.wellnessCheckins.length - 1];
  if (!last) return true;
  const days = (Date.now() - +new Date(last.capturedAt)) / 86_400_000;
  return days >= 7;
}

/** Items shown in the Today screen's "Today" list — active meds + today's reminders. */
export function selectTodayItems() {
  const s = useData.getState();
  const items: Array<{ id: string; title: string; meta: string; type: string }> = [];

  for (const m of selectActiveMedicines(s.medicines)) {
    items.push({
      id: m.id,
      title: m.name,
      meta: `dose ${m.dosesGiven + 1} of ${m.dosesTotal}`,
      type: "medicine",
    });
  }

  for (const r of s.reminders) {
    if (r.status !== "pending") continue;
    if (!isToday(r.dueAt)) continue;
    items.push({
      id: r.id,
      title: r.title,
      meta: `Today, ${timeOnly(r.dueAt)}`,
      type: r.type,
    });
  }

  return items;
}

/** Most recent caregiver activity for the "Last 24 hours" line. */
export function selectLast24h(): string {
  const s = useData.getState();
  const recent: Array<{ at: number; text: string }> = [];

  s.memories.forEach((m) => {
    recent.push({
      at: +new Date(m.createdAt ?? m.date),
      text: `Memory saved: ${m.title}`,
    });
  });
  s.wellnessCheckins.forEach((c) => {
    recent.push({ at: +new Date(c.capturedAt), text: `Wellness check-in logged.` });
  });
  s.reminders
    .filter((r) => r.status === "done" && r.completedAt)
    .forEach((r) => {
      recent.push({ at: +new Date(r.completedAt!), text: `${r.title} marked given.` });
    });

  const oneDay = 86_400_000;
  const cutoff = Date.now() - oneDay;
  const within = recent.filter((r) => r.at > cutoff).sort((a, b) => b.at - a.at);
  if (within.length === 0) return "Nothing logged today. That's okay.";
  return within[0].text;
}

/** Counts for ChildProfile vault tiles. */
export function selectVaultCounts() {
  const s = useData.getState();
  const givenCount = s.vaccines.filter((v) => v.given).length;
  const totalVaccines = s.vaccines.length;
  const nextVaccine = s.vaccines.find((v) => !v.given);
  const activeMedCount = s.medicines.filter((m) => m.active).length;
  const documentCount = s.documents.length;
  const lastDocument = s.documents[0];

  return {
    givenCount,
    totalVaccines,
    nextVaccine,
    activeMedCount,
    activeMedName: s.medicines.find((m) => m.active)?.name,
    documentCount,
    lastDocumentRelative: lastDocument
      ? shortDate(lastDocument.capturedAt)
      : null,
  };
}
