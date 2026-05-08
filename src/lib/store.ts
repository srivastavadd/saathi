import { create } from "zustand";

type Toast = { id: number; message: string; undo?: () => void };

interface AppState {
  // Toast queue
  toasts: Toast[];
  showToast: (message: string, opts?: { undo?: () => void }) => void;
  dismissToast: (id: number) => void;

  // Today screen variant override (for demo / state inspection)
  todayVariant: "default" | "quiet" | "first-time" | "wellness-due";
  setTodayVariant: (v: AppState["todayVariant"]) => void;

  // Onboarding state — persists choice across screens during a session
  onboarding: {
    childName: string;
    childDob: string;
  };
  setOnboarding: (patch: Partial<AppState["onboarding"]>) => void;

  // Capture sheet
  captureSheetOpen: boolean;
  openCaptureSheet: () => void;
  closeCaptureSheet: () => void;

  // Wellness sheet
  wellnessSheetOpen: boolean;
  openWellness: () => void;
  closeWellness: () => void;

  // Milestone overlay
  milestoneOverlay: { name: string } | null;
  showMilestone: (name: string) => void;
  clearMilestone: () => void;
}

let toastId = 0;
export const useApp = create<AppState>((set, get) => ({
  toasts: [],
  showToast: (message, opts) => {
    const id = ++toastId;
    set({ toasts: [...get().toasts, { id, message, undo: opts?.undo }] });
    setTimeout(() => {
      set({ toasts: get().toasts.filter((t) => t.id !== id) });
    }, 2000);
  },
  dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),

  todayVariant: "default",
  setTodayVariant: (v) => set({ todayVariant: v }),

  onboarding: { childName: "", childDob: "" },
  setOnboarding: (patch) => set({ onboarding: { ...get().onboarding, ...patch } }),

  captureSheetOpen: false,
  openCaptureSheet: () => set({ captureSheetOpen: true }),
  closeCaptureSheet: () => set({ captureSheetOpen: false }),

  wellnessSheetOpen: false,
  openWellness: () => set({ wellnessSheetOpen: true }),
  closeWellness: () => set({ wellnessSheetOpen: false }),

  milestoneOverlay: null,
  showMilestone: (name) => {
    set({ milestoneOverlay: { name } });
    setTimeout(() => set({ milestoneOverlay: null }), 2500);
  },
  clearMilestone: () => set({ milestoneOverlay: null }),
}));
