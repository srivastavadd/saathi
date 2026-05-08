/** Form validation helpers — return error message or null if valid. */

export function validateName(v: string): string | null {
  const t = v.trim();
  if (t.length === 0) return "Please enter a name.";
  if (t.length > 50) return "That's a bit long — keep it under 50 characters.";
  return null;
}

export function validateDob(v: string): string | null {
  if (!v) return "Please pick a date.";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return "That date doesn't look right.";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (d > today) return "Birthday can't be in the future.";
  const eighteenYearsAgo = new Date();
  eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);
  if (d < eighteenYearsAgo) return "Saathi is for children under 18.";
  return null;
}

export function validatePhone(v: string): string | null {
  const digits = v.replace(/\D/g, "");
  if (digits.length === 0) return "Please enter a phone number.";
  if (digits.length < 10) return "That number looks short.";
  if (digits.length > 15) return "That number looks long.";
  return null;
}

export function validateEmail(v: string): string | null {
  const t = v.trim();
  if (t.length === 0) return "Please enter an email.";
  // Pragmatic, not pedantic.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return "That email doesn't look right.";
  return null;
}

export function validateContact(v: string): string | null {
  const t = v.trim();
  if (t.length === 0) return "Please enter a phone or email.";
  if (t.includes("@")) return validateEmail(t);
  return validatePhone(t);
}

export function validateRequired(v: string, fieldName = "this"): string | null {
  if (!v.trim()) return `Please add ${fieldName}.`;
  return null;
}

export function validateFutureDate(v: string): string | null {
  if (!v) return "Please pick a date.";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return "That date doesn't look right.";
  if (d < new Date(Date.now() - 86_400_000)) return "Pick a date in the future.";
  return null;
}
