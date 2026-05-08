import { useState } from "react";
import { useApp } from "@/lib/store";
import { useData } from "@/lib/data-store";
import { BottomSheet } from "@/components/overlays/BottomSheet";
import { BreathVisual } from "@/components/illustrations";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";
import type { WellnessMood } from "@/data/types";

const moods: Array<{ label: string; mood: WellnessMood }> = [
  { label: "Tired", mood: "tired" },
  { label: "Stretched", mood: "stretched" },
  { label: "Worried", mood: "worried" },
  { label: "Actually okay", mood: "okay" },
];

export function WellnessSheet() {
  const open = useApp((s) => s.wellnessSheetOpen);
  const close = useApp((s) => s.closeWellness);
  const showToast = useApp((s) => s.showToast);
  const saveCheckin = useData((s) => s.saveWellnessCheckin);
  const muteWellness = useData((s) => s.muteWellness);
  const [tapped, setTapped] = useState<string | null>(null);

  function pick(m: { label: string; mood: WellnessMood }) {
    setTapped(m.label);
    saveCheckin({ mood: m.mood });
    setTimeout(() => {
      close();
      setTapped(null);
    }, 3200);
  }

  function muteAndClose() {
    muteWellness(30);
    showToast("Muted for 30 days.");
    close();
  }

  return (
    <BottomSheet open={open} onClose={close} background="cream-warm" speed="soft">
      <AnimatePresence mode="wait">
        {!tapped ? (
          <motion.div
            key="ask"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="text-center"
          >
            <p className="text-eyebrow uppercase text-stone-quiet mb-2 mt-1">A quiet check-in</p>
            <h2 className="text-headline font-serif text-ink tracking-[-0.012em]">
              How are you doing today?
            </h2>
            <div className="mt-9 flex justify-center">
              <BreathVisual />
            </div>
            <div className="mt-10 space-y-3">
              {moods.map((m) => (
                <button
                  key={m.mood}
                  onClick={() => pick(m)}
                  className={cn(
                    "block w-full h-14 rounded-md",
                    "bg-warm-white-elevated text-body-lg text-ink-warm",
                    "shadow-xs shadow-ring-soft",
                    "transition-all duration-quick active:bg-sage-mist active:scale-[0.99]",
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <p className="mt-7 text-caption font-serif italic text-stone-quiet">
              Or just close this. That's okay too.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="response"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="py-14 text-center"
          >
            <p className="text-headline font-serif text-ink tracking-tight">Heard.</p>
            <p className="mt-7 text-body-serif font-serif text-ink-soft leading-relaxed max-w-[28ch] mx-auto">
              You're doing well. We've got the rest.
            </p>
            <button onClick={muteAndClose} className="mt-12 text-button text-sage-deep">
              Mute for 30 days
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </BottomSheet>
  );
}
