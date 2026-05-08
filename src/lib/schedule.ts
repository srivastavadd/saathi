import type { Vaccine, Reminder } from "@/data/types";
import { uid } from "./uid";

/**
 * Simplified IAP (Indian Academy of Paediatrics) schedule.
 * Each entry = one vaccine event; weeksAfterBirth lets us derive due dates.
 *
 * Real apps would key off a reference table; for MVP this is enough to make
 * Today, Vaccines, and the reminder system feel real.
 */
const IAP_SCHEDULE: Array<{ name: string; weeksAfterBirth: number }> = [
  { name: "BCG", weeksAfterBirth: 0 },
  { name: "Hep-B 1", weeksAfterBirth: 0 },
  { name: "OPV-0", weeksAfterBirth: 0 },
  { name: "DTwP-1", weeksAfterBirth: 6 },
  { name: "Hep-B 2", weeksAfterBirth: 6 },
  { name: "Rotavirus-1", weeksAfterBirth: 6 },
  { name: "DTwP-2", weeksAfterBirth: 10 },
  { name: "Rotavirus-2", weeksAfterBirth: 10 },
  { name: "DTwP-3", weeksAfterBirth: 14 },
  { name: "Hep-B 3", weeksAfterBirth: 14 },
  { name: "Influenza", weeksAfterBirth: 26 },
  { name: "MMR-1", weeksAfterBirth: 39 },
  { name: "Hep-A 1", weeksAfterBirth: 52 },
  { name: "MMR-2", weeksAfterBirth: 65 },
  { name: "Varicella", weeksAfterBirth: 65 },
  { name: "DTwP Booster", weeksAfterBirth: 78 },
];

/**
 * Generate a vaccine list for a child given DOB. Vaccines whose due date is
 * in the past are pre-marked as `given` (assumption: parent had a normal
 * pediatric schedule). The first not-yet-due vaccine gets `reminderSet=true`.
 */
export function generateVaccinesForChild(dob: string): Vaccine[] {
  const dobDate = new Date(dob);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const vaccines: Vaccine[] = IAP_SCHEDULE.map((entry) => {
    const due = new Date(dobDate);
    due.setDate(due.getDate() + entry.weeksAfterBirth * 7);
    return {
      id: uid("vac"),
      name: entry.name,
      date: due.toISOString().slice(0, 10),
      given: due < today,
      reminderSet: false,
    };
  });

  const firstUpcoming = vaccines.find((v) => !v.given);
  if (firstUpcoming) firstUpcoming.reminderSet = true;

  return vaccines;
}

/**
 * Produce reminder records for any vaccines marked reminderSet.
 * Each reminder fires at 09:00 on the due date.
 */
export function generateRemindersForVaccines(vaccines: Vaccine[]): Reminder[] {
  return vaccines
    .filter((v) => v.reminderSet && !v.given)
    .map((v) => {
      const due = new Date(v.date);
      due.setHours(9, 0, 0, 0);
      return {
        id: uid("rem"),
        type: "vaccine",
        title: v.name,
        details: "Routine vaccination",
        dueAt: due.toISOString(),
        remindBeforeDays: [14, 3, 0],
        status: "pending",
        linkedVaccineId: v.id,
        createdAt: new Date().toISOString(),
      };
    });
}
