import { type ReactNode, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dur, ease } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function BottomSheet({
  open,
  onClose,
  children,
  background = "cream",
  speed = "standard",
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  background?: "cream" | "cream-warm";
  speed?: "standard" | "soft";
}) {
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  const duration = speed === "soft" ? dur.soft : dur.standard;
  const easing = speed === "soft" ? ease.soft : ease.out;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close sheet"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: dur.standard }}
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-xs"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration, ease: easing }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => { if (info.offset.y > 100) onClose(); }}
            className={cn(
              "fixed left-0 right-0 bottom-0 z-50 max-h-[88dvh] overflow-y-auto",
              "rounded-t-2xl shadow-xl",
              background === "cream" ? "bg-page-warm" : "bg-page-warm-deep",
              "pb-[env(safe-area-inset-bottom)]",
            )}
          >
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-9 h-1 rounded-full bg-putty-deep" />
            </div>
            <div className="px-7 pb-7">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
