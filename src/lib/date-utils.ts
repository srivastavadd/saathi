/** Date formatting helpers used across the app. */

export function shortDate(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
  });
}

export function longDate(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function dateAndTime(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function timeOnly(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function relativeFromNow(iso: string): string {
  const ms = +new Date(iso) - Date.now();
  const abs = Math.abs(ms);
  const minutes = Math.round(abs / 60_000);
  const hours = Math.round(abs / 3_600_000);
  const days = Math.round(abs / 86_400_000);

  const past = ms < 0;
  if (minutes < 1) return past ? "just now" : "in a moment";
  if (minutes < 60) return past ? `${minutes} min ago` : `in ${minutes} min`;
  if (hours < 24) return past ? `${hours} hr ago` : `in ${hours} hr`;
  if (days < 7) return past ? `${days} day${days === 1 ? "" : "s"} ago` : `in ${days} day${days === 1 ? "" : "s"}`;
  if (days < 30) {
    const weeks = Math.round(days / 7);
    return past ? `${weeks} wk ago` : `in ${weeks} wk`;
  }
  return shortDate(iso);
}

export function ageInMonths(dobIso: string): number {
  const dob = new Date(dobIso);
  const now = new Date();
  return (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
}

export function isToday(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function isInNextDays(iso: string, days: number): boolean {
  const d = +new Date(iso);
  const now = Date.now();
  return d > now && d - now <= days * 86_400_000;
}

export function startOfDay(d: Date = new Date()): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function endOfDay(d: Date = new Date()): Date {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
}
