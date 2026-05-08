// ============================================================================
// Saathi data types — used by the persisted data store and all screens.
// Keep names stable; renaming forces a localStorage migration.
// ============================================================================

export type CaregiverRole = "mother" | "father" | "grandparent" | "nanny" | "other";

export type Caregiver = {
  id: string;
  name: string;
  role: CaregiverRole;
  contact?: string;            // phone or email
  avatarColor?: string;
  pendingInvite?: boolean;
  invitedAt?: string;
};

export type Child = {
  id: string;
  name: string;
  dob: string;                 // ISO date "YYYY-MM-DD"
  bloodGroup?: string;
  allergies?: string[];
  photo?: string;              // data-URI placeholder for now
};

export type Pediatrician = {
  id?: string;
  name: string;
  clinic: string;
  phone: string;
  distanceKm?: number;
};

export type TodayItem = {
  id: string;
  type: "medicine" | "vaccine" | "appointment" | "custom";
  title: string;
  meta: string;
  completed?: boolean;
  hero?: boolean;
};

export type HeroAction = {
  primaryLabel: string;
  primaryAction: "mark_given" | "snooze" | "set_reminder" | "open" | "log_wellness";
  secondaryLabel?: string;
  secondaryAction?: "snooze" | "edit" | "dismiss";
  linkedReminderId?: string;
};

export type Hero = {
  kind: "active_dose" | "vaccine_due" | "appointment" | "quiet_day" | "first_time";
  title: string;
  body: string;
  lastGiven?: string;
  action?: HeroAction;
};

export type MemoryType = "photo" | "voice" | "note";

export type Memory = {
  id: string;
  type: MemoryType;
  title: string;
  caption?: string;
  date: string;                // ISO date
  isMilestone?: boolean;
  photoUrl?: string;
  durationSec?: number;
  createdAt?: string;
};

export type Vaccine = {
  id: string;
  name: string;
  date: string;                // given date or due date
  given: boolean;
  reminderSet?: boolean;
};

export type Medicine = {
  id: string;
  name: string;
  dosesGiven: number;
  dosesTotal: number;
  active: boolean;
  startDate: string;
  notes?: string;
};

export type DocumentType = "vaccine_card" | "prescription" | "report" | "school" | "other";

export type DocumentItem = {
  id: string;
  name: string;
  type: DocumentType;
  source?: string;             // e.g. "Apollo Cradle"
  capturedAt: string;
  thumbUrl?: string;
  extractedSummary?: string;
};

export type ReminderType = "vaccine" | "medicine" | "appointment" | "custom";
export type ReminderStatus = "pending" | "done" | "dismissed";

export type Reminder = {
  id: string;
  type: ReminderType;
  title: string;
  details?: string;
  dueAt: string;               // ISO datetime
  remindBeforeDays: number[];  // e.g. [14, 3, 0]
  status: ReminderStatus;
  linkedVaccineId?: string;
  linkedMedicineId?: string;
  createdAt: string;
  completedAt?: string;
};

export type WellnessMood = "tired" | "stretched" | "worried" | "okay";

export type WellnessCheckin = {
  id: string;
  mood: WellnessMood;
  note?: string;
  capturedAt: string;
};

export type NotificationKind = "reminder" | "milestone" | "invite" | "system";

export type NotificationItem = {
  id: string;
  kind: NotificationKind;
  title: string;
  body?: string;
  createdAt: string;
  read: boolean;
  linkedId?: string;
};

export type Tone = "calm" | "warm" | "concise";

export type Preferences = {
  notificationsPerWeek: number;     // 0-7, default 3
  quietHoursStart: number;          // 0-23, default 22
  quietHoursEnd: number;            // 0-23, default 8
  voiceTone: Tone;
  saveMemoriesQuietly: boolean;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  body: string;
  embeddedAction?: { label: string; subtitle?: string; type: "call" | "navigate" };
  emergency?: boolean;
};
