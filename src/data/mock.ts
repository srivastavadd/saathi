import type {
  Child, Caregiver, Pediatrician, Hero, TodayItem, Memory,
  Vaccine, Medicine, ChatMessage,
} from "./types";

export const child: Child = {
  id: "aarav",
  name: "Aarav",
  dob: "2024-11-12",
  bloodGroup: "B+",
  allergies: [],
};

export const caregivers: Caregiver[] = [
  { id: "u1", name: "You", role: "mother" },
  { id: "u2", name: "Avinash", role: "father", pendingInvite: true },
];

export const pediatrician: Pediatrician = {
  name: "Dr. Sharma",
  clinic: "Apollo Cradle",
  phone: "+91 80 4567 8900",
  distanceKm: 4.2,
};

// Default Today hero — active medication dose due now
export const heroDefault: Hero = {
  kind: "active_dose",
  title: "Crocin · dose 3 of 5",
  body: "Due at 2:00 pm",
  lastGiven: "Last given: 9:01 am, by Avinash",
  action: {
    primaryLabel: "Mark given",
    primaryAction: "mark_given",
    secondaryLabel: "Snooze 30 min",
    secondaryAction: "snooze",
  },
};

export const heroQuietDay: Hero = {
  kind: "quiet_day",
  title: "All quiet today.",
  body: "Aarav is doing well.",
};

export const heroFirstTime: Hero = {
  kind: "first_time",
  title: "Next vaccine — MMR",
  body: "Due 14 June. We'll remind you 2 weeks before, 3 days before, and on the day.",
  action: {
    primaryLabel: "Got it",
    primaryAction: "open",
  },
};

export const todayItems: TodayItem[] = [
  { id: "t1", type: "medicine", title: "Iron drops", meta: "bedtime" },
  { id: "t2", type: "medicine", title: "Eczema cream", meta: "2 more days" },
  { id: "t3", type: "appointment", title: "Pediatrician", meta: "Friday 4 pm" },
];

export const last24h = "Avinash logged dinner at 7 pm.";

export const memories: Memory[] = [
  {
    id: "m1",
    type: "photo",
    title: "First laugh",
    caption: "He laughed for almost a full minute.",
    date: "2025-05-18",
    isMilestone: true,
    photoUrl: "",
  },
  {
    id: "m2",
    type: "voice",
    title: "Voice note",
    caption: '"He said dada today!"',
    date: "2026-05-04",
    durationSec: 18,
  },
  {
    id: "m3",
    type: "photo",
    title: "Park visit",
    caption: "6 photos",
    date: "2026-05-02",
  },
  {
    id: "m4",
    type: "photo",
    title: "First steps",
    caption: "Saved as a milestone",
    date: "2026-04-21",
    isMilestone: true,
  },
  {
    id: "m5",
    type: "note",
    title: "Note",
    caption: "Slept through the night without fussing — first time in weeks.",
    date: "2026-04-08",
  },
];

export const vaccines: Vaccine[] = [
  { id: "v1", name: "BCG", date: "2024-11-12", given: true },
  { id: "v2", name: "Hep B", date: "2024-11-12", given: true },
  { id: "v3", name: "OPV-0", date: "2024-11-12", given: true },
  { id: "v4", name: "DTwP-1", date: "2025-02-06", given: true },
  { id: "v5", name: "DTwP-2", date: "2025-04-12", given: true },
  { id: "v6", name: "MMR", date: "2026-06-14", given: false, reminderSet: true },
  { id: "v7", name: "DTwP-3", date: "2026-09-01", given: false },
  { id: "v8", name: "Hep A", date: "2026-09-15", given: false },
];

export const medicines: Medicine[] = [
  { id: "med1", name: "Crocin", dosesGiven: 2, dosesTotal: 5, active: true, startDate: "2026-05-06" },
];

export const askSuggestions = [
  "Is his sleep schedule normal for 18 months?",
  "What can I do for a small fever after vaccines?",
  "When should I worry about a cough?",
];

export const askConversation: ChatMessage[] = [
  {
    id: "c1",
    role: "user",
    body: "Is his sleep schedule normal for 18 months?",
  },
  {
    id: "c2",
    role: "assistant",
    body: "At 18 months, most kids do 11–14 hours total — usually one nap of 1–2 hours plus a long stretch overnight. Aarav's last few nights logged about 11 hours. That's well within range. Curious if something's off?",
  },
];

export const askMedicalDeferExample: ChatMessage[] = [
  {
    id: "c3",
    role: "user",
    body: "Aarav has had a fever of 102 for two days. What should I do?",
  },
  {
    id: "c4",
    role: "assistant",
    body: "Two days of 102°F is something your pediatrician will want to know about — especially with no other clear symptoms. This is one to call about today rather than wait.",
    embeddedAction: {
      label: "Call Dr. Sharma",
      subtitle: "Apollo Cradle · 4.2 km · open until 7 pm",
      type: "call",
    },
  },
];
