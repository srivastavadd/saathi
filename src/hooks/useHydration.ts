import { useData } from "@/lib/data-store";

/** True once Zustand has rehydrated from localStorage. */
export function useHydration(): boolean {
  return useData((s) => s._hasHydrated);
}
