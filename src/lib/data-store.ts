import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  Caregiver, CaregiverRole, Child, DocumentItem, Medicine, Memory,
  NotificationItem, Pediatrician, Preferences, Reminder, Vaccine,
  WellnessCheckin, WellnessMood,
} from "@/data/types";
import { uid } from "./uid";
import {
  generateVaccinesForChild,
  generateRemindersForVaccines,
} from "./schedule";

// ----------------------------------------------------------------------------
// State shape — fully persisted to localStorage under "saathi.v1"
// ----------------------------------------------------------------------------
type State = {
  // Identity
  child: Child | null;
  caregivers: Caregiver[];
  pediatrician: Pediatrician | null;

  // Health vault
  vaccines: Vaccine[];
  medicines: Medicine[];
  documents: DocumentItem[];

  // Joy
  memories: Memory[];

  // Reminders
  reminders: Reminder[];

  // Wellness
  wellnessCheckins: WellnessCheckin[];
  wellnessMutedUntil: string | null;

  // Notifications
  notifications: NotificationItem[];

  // Preferences
  preferences: Preferences;

  // Onboarding & UX flags
  onboardingComplete: boolean;
  hasSeenWelcome: boolean;
  firstTimeHeroDismissed: boolean;

  // Hydration (NOT persisted)
  _hasHydrated: boolean;
};

type Actions = {
  // Hydration
  setHasHydrated: (v: boolean) => void;

  // Onboarding
  setHasSeenWelcome: () => void;
  completeOnboarding: () => void;
  dismissFirstTimeHero: () => void;

  // Child — saving a child also generates the vaccine schedule + reminders
  setChild: (input: Omit<Child, "id">) => Child;
  updateChild: (patch: Partial<Child>) => void;

  // Caregivers
  inviteCaregiver: (input: { contact: string; role?: CaregiverRole; name?: string }) => Caregiver;
  resendInvite: (id: string) => void;
  removeCaregiver: (id: string) => void;

  // Pediatrician
  setPediatrician: (p: Omit<Pediatrician, "id">) => void;
  removePediatrician: () => void;

  // Vaccines
  seedExtractedVaccines: (list: Array<Omit<Vaccine, "id">>) => Vaccine[];
  markVaccineGiven: (id: string, dateGiven?: string) => void;
  unmarkVaccineGiven: (id: string) => void;
  toggleVaccineReminder: (id: string) => void;
  addVaccine: (input: Omit<Vaccine, "id">) => Vaccine;

  // Medicines
  addMedicine: (input: Omit<Medicine, "id">) => Medicine;
  updateMedicine: (id: string, patch: Partial<Medicine>) => void;
  incrementMedicineDose: (id: string) => void;
  deleteMedicine: (id: string) => void;

  // Documents
  addDocument: (input: Omit<DocumentItem, "id" | "capturedAt">) => DocumentItem;
  deleteDocument: (id: string) => void;

  // Memories
  addMemory: (input: Omit<Memory, "id" | "createdAt">) => Memory;
  updateMemory: (id: string, patch: Partial<Memory>) => void;
  deleteMemory: (id: string) => void;

  // Reminders
  addReminder: (input: Omit<Reminder, "id" | "createdAt" | "status">) => Reminder;
  updateReminder: (id: string, patch: Partial<Reminder>) => void;
  deleteReminder: (id: string) => void;
  markReminderDone: (id: string) => void;
  snoozeReminder: (id: string, minutes: number) => void;

  // Wellness
  saveWellnessCheckin: (input: { mood: WellnessMood; note?: string }) => void;
  muteWellness: (days: number) => void;

  // Notifications
  addNotification: (input: Omit<NotificationItem, "id" | "createdAt" | "read">) => NotificationItem;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;

  // Preferences
  updatePreferences: (patch: Partial<Preferences>) => void;

  // Demo / reset
  seedDemoData: () => void;
  resetAll: () => void;
};

// ----------------------------------------------------------------------------
// Defaults
// ----------------------------------------------------------------------------
const defaultPreferences: Preferences = {
  notificationsPerWeek: 3,
  quietHoursStart: 22,
  quietHoursEnd: 8,
  voiceTone: "calm",
  saveMemoriesQuietly: false,
};

const defaultPediatrician: Pediatrician = {
  id: "ped_default",
  name: "Dr. Sharma",
  clinic: "Apollo Cradle",
  phone: "+91 80 4567 8900",
  distanceKm: 4.2,
};

const initialState: State = {
  child: null,
  caregivers: [],
  pediatrician: defaultPediatrician,
  vaccines: [],
  medicines: [],
  documents: [],
  memories: [],
  reminders: [],
  wellnessCheckins: [],
  wellnessMutedUntil: null,
  notifications: [],
  preferences: defaultPreferences,
  onboardingComplete: false,
  hasSeenWelcome: false,
  firstTimeHeroDismissed: false,
  _hasHydrated: false,
};

// ----------------------------------------------------------------------------
// Store
// ----------------------------------------------------------------------------
export const useData = create<State & Actions>()(
  persist(
    (set, get) => ({
      ...initialState,

      // ----- Hydration -----
      setHasHydrated: (v) => set({ _hasHydrated: v }),

      // ----- Onboarding -----
      setHasSeenWelcome: () => set({ hasSeenWelcome: true }),
      completeOnboarding: () => set({ onboardingComplete: true }),
      dismissFirstTimeHero: () => set({ firstTimeHeroDismissed: true }),

      // ----- Child -----
      // Setting a new child wipes any prior schedule and regenerates from DOB.
      setChild: (input) => {
        const child: Child = { id: get().child?.id ?? uid("child"), ...input };
        const vaccines = generateVaccinesForChild(child.dob);
        const reminders = generateRemindersForVaccines(vaccines);
        set({ child, vaccines, reminders });
        return child;
      },
      updateChild: (patch) =>
        set((s) => (s.child ? { child: { ...s.child, ...patch } } : s)),

      // ----- Caregivers -----
      inviteCaregiver: ({ contact, role = "father", name }) => {
        const cg: Caregiver = {
          id: uid("cg"),
          name: name ?? defaultNameFromContact(contact),
          role,
          contact,
          pendingInvite: true,
          invitedAt: new Date().toISOString(),
        };
        set((s) => ({ caregivers: [...s.caregivers, cg] }));
        return cg;
      },
      resendInvite: (id) =>
        set((s) => ({
          caregivers: s.caregivers.map((c) =>
            c.id === id ? { ...c, invitedAt: new Date().toISOString() } : c,
          ),
        })),
      removeCaregiver: (id) =>
        set((s) => ({ caregivers: s.caregivers.filter((c) => c.id !== id) })),

      // ----- Pediatrician -----
      setPediatrician: (p) => set({ pediatrician: { id: uid("ped"), ...p } }),
      removePediatrician: () => set({ pediatrician: null }),

      // ----- Vaccines -----
      seedExtractedVaccines: (list) => {
        const seeded: Vaccine[] = list.map((v) => ({ id: uid("vac"), ...v }));
        set((s) => ({ vaccines: [...s.vaccines, ...seeded] }));
        return seeded;
      },
      markVaccineGiven: (id, dateGiven) =>
        set((s) => ({
          vaccines: s.vaccines.map((v) =>
            v.id === id
              ? { ...v, given: true, date: dateGiven ?? new Date().toISOString().slice(0, 10) }
              : v,
          ),
          // Mark the linked reminder done too
          reminders: s.reminders.map((r) =>
            r.linkedVaccineId === id
              ? { ...r, status: "done", completedAt: new Date().toISOString() }
              : r,
          ),
        })),
      unmarkVaccineGiven: (id) =>
        set((s) => ({
          vaccines: s.vaccines.map((v) =>
            v.id === id ? { ...v, given: false } : v,
          ),
        })),
      toggleVaccineReminder: (id) =>
        set((s) => ({
          vaccines: s.vaccines.map((v) =>
            v.id === id ? { ...v, reminderSet: !v.reminderSet } : v,
          ),
        })),
      addVaccine: (input) => {
        const v: Vaccine = { id: uid("vac"), ...input };
        set((s) => ({ vaccines: [...s.vaccines, v] }));
        return v;
      },

      // ----- Medicines -----
      addMedicine: (input) => {
        const m: Medicine = { id: uid("med"), ...input };
        set((s) => ({ medicines: [...s.medicines, m] }));
        return m;
      },
      updateMedicine: (id, patch) =>
        set((s) => ({
          medicines: s.medicines.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        })),
      incrementMedicineDose: (id) =>
        set((s) => ({
          medicines: s.medicines.map((m) => {
            if (m.id !== id) return m;
            const next = Math.min(m.dosesGiven + 1, m.dosesTotal);
            return { ...m, dosesGiven: next, active: next < m.dosesTotal };
          }),
        })),
      deleteMedicine: (id) =>
        set((s) => ({ medicines: s.medicines.filter((m) => m.id !== id) })),

      // ----- Documents -----
      addDocument: (input) => {
        const d: DocumentItem = {
          id: uid("doc"),
          capturedAt: new Date().toISOString(),
          ...input,
        };
        set((s) => ({ documents: [d, ...s.documents] }));
        return d;
      },
      deleteDocument: (id) =>
        set((s) => ({ documents: s.documents.filter((d) => d.id !== id) })),

      // ----- Memories -----
      addMemory: (input) => {
        const m: Memory = {
          id: uid("mem"),
          createdAt: new Date().toISOString(),
          ...input,
        };
        set((s) => ({ memories: [m, ...s.memories] }));
        return m;
      },
      updateMemory: (id, patch) =>
        set((s) => ({
          memories: s.memories.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        })),
      deleteMemory: (id) =>
        set((s) => ({ memories: s.memories.filter((m) => m.id !== id) })),

      // ----- Reminders -----
      addReminder: (input) => {
        const r: Reminder = {
          id: uid("rem"),
          status: "pending",
          createdAt: new Date().toISOString(),
          ...input,
        };
        set((s) => ({ reminders: [...s.reminders, r] }));
        return r;
      },
      updateReminder: (id, patch) =>
        set((s) => ({
          reminders: s.reminders.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        })),
      deleteReminder: (id) =>
        set((s) => ({ reminders: s.reminders.filter((r) => r.id !== id) })),
      markReminderDone: (id) =>
        set((s) => {
          const r = s.reminders.find((x) => x.id === id);
          let vaccines = s.vaccines;
          if (r?.linkedVaccineId) {
            vaccines = vaccines.map((v) =>
              v.id === r.linkedVaccineId
                ? { ...v, given: true, date: new Date().toISOString().slice(0, 10) }
                : v,
            );
          }
          return {
            reminders: s.reminders.map((rem) =>
              rem.id === id
                ? { ...rem, status: "done", completedAt: new Date().toISOString() }
                : rem,
            ),
            vaccines,
          };
        }),
      snoozeReminder: (id, minutes) =>
        set((s) => ({
          reminders: s.reminders.map((r) =>
            r.id === id
              ? { ...r, dueAt: new Date(Date.now() + minutes * 60_000).toISOString() }
              : r,
          ),
        })),

      // ----- Wellness -----
      saveWellnessCheckin: ({ mood, note }) =>
        set((s) => ({
          wellnessCheckins: [
            ...s.wellnessCheckins,
            { id: uid("well"), mood, note, capturedAt: new Date().toISOString() },
          ],
        })),
      muteWellness: (days) =>
        set({ wellnessMutedUntil: new Date(Date.now() + days * 86_400_000).toISOString() }),

      // ----- Notifications -----
      addNotification: (input) => {
        const n: NotificationItem = {
          id: uid("not"),
          read: false,
          createdAt: new Date().toISOString(),
          ...input,
        };
        set((s) => ({ notifications: [n, ...s.notifications] }));
        return n;
      },
      markNotificationRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n,
          ),
        })),
      clearAllNotifications: () => set({ notifications: [] }),

      // ----- Preferences -----
      updatePreferences: (patch) =>
        set((s) => ({ preferences: { ...s.preferences, ...patch } })),

      // ----- Demo seed — creates a believable Aarav instance -----
      seedDemoData: () => {
        const dob = new Date();
        dob.setMonth(dob.getMonth() - 18);
        const dobIso = dob.toISOString().slice(0, 10);

        const child: Child = {
          id: uid("child"),
          name: "Aarav",
          dob: dobIso,
          bloodGroup: "B+",
          allergies: [],
        };
        const vaccines = generateVaccinesForChild(dobIso);
        const reminders = generateRemindersForVaccines(vaccines);

        const medicines: Medicine[] = [
          {
            id: uid("med"),
            name: "Crocin",
            dosesGiven: 2,
            dosesTotal: 5,
            active: true,
            startDate: new Date(Date.now() - 86_400_000 * 2).toISOString().slice(0, 10),
            notes: "For low fever",
          },
        ];

        const memories: Memory[] = [
          {
            id: uid("mem"),
            type: "photo",
            title: "First laugh",
            caption: "He laughed for almost a full minute.",
            date: new Date(Date.now() - 86_400_000 * 7).toISOString().slice(0, 10),
            isMilestone: true,
            createdAt: new Date(Date.now() - 86_400_000 * 7).toISOString(),
          },
          {
            id: uid("mem"),
            type: "voice",
            title: "Voice note",
            caption: '"He said dada today!"',
            date: new Date(Date.now() - 86_400_000 * 4).toISOString().slice(0, 10),
            durationSec: 18,
            createdAt: new Date(Date.now() - 86_400_000 * 4).toISOString(),
          },
          {
            id: uid("mem"),
            type: "photo",
            title: "Park visit",
            caption: "6 photos",
            date: new Date(Date.now() - 86_400_000 * 6).toISOString().slice(0, 10),
            createdAt: new Date(Date.now() - 86_400_000 * 6).toISOString(),
          },
          {
            id: uid("mem"),
            type: "photo",
            title: "First steps",
            caption: "Saved as a milestone",
            date: new Date(Date.now() - 86_400_000 * 17).toISOString().slice(0, 10),
            isMilestone: true,
            createdAt: new Date(Date.now() - 86_400_000 * 17).toISOString(),
          },
        ];

        const caregivers: Caregiver[] = [
          {
            id: uid("cg"),
            name: "Avinash",
            role: "father",
            contact: "+91 98765 43210",
            pendingInvite: true,
            invitedAt: new Date(Date.now() - 86_400_000 * 3).toISOString(),
          },
        ];

        set({
          child,
          vaccines,
          reminders,
          medicines,
          memories,
          caregivers,
          documents: [],
          wellnessCheckins: [],
          wellnessMutedUntil: null,
          notifications: [],
          onboardingComplete: true,
          firstTimeHeroDismissed: true,
          hasSeenWelcome: true,
        });
      },

      resetAll: () => set({ ...initialState, _hasHydrated: true }),
    }),
    {
      name: "saathi.v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Don't persist hydration flag — derived per session
      partialize: (state) =>
        Object.fromEntries(
          Object.entries(state).filter(([k]) => k !== "_hasHydrated"),
        ) as State & Actions,
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      migrate: (state) => state as State & Actions,
    },
  ),
);

function defaultNameFromContact(contact: string): string {
  const trimmed = contact.trim();
  if (trimmed.includes("@")) {
    const local = trimmed.split("@")[0];
    return local.charAt(0).toUpperCase() + local.slice(1);
  }
  return "Co-parent";
}
