import { useEffect, useState } from "react";

export type TimeOfDay = "morning" | "day" | "evening" | "night" | "deep-night";

export function useTimeOfDay(): TimeOfDay {
  const [tod, setTod] = useState<TimeOfDay>(getTod());
  useEffect(() => {
    const id = setInterval(() => setTod(getTod()), 60_000);
    return () => clearInterval(id);
  }, []);
  return tod;
}

function getTod(): TimeOfDay {
  const h = new Date().getHours();
  if (h >= 0 && h < 5) return "deep-night"; // 3am dim mode
  if (h >= 5 && h < 12) return "morning";
  if (h >= 12 && h < 17) return "day";
  if (h >= 17 && h < 21) return "evening";
  return "night";
}

export function greetingFor(tod: TimeOfDay): string {
  switch (tod) {
    case "deep-night": return "It's late.";
    case "morning": return "Good morning.";
    case "day": return "Hello.";
    case "evening": return "Good evening.";
    case "night": return "Hi.";
  }
}
