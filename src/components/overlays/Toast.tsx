import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/lib/store";
import { dur, ease } from "@/lib/motion";

export function ToastHost() {
  const toasts = useApp((s) => s.toasts);
  return (
    <div className="fixed left-0 right-0 z-50 px-6 bottom-[calc(72px+env(safe-area-inset-bottom)+24px)] pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: dur.standard, ease: ease.out }}
            className="bg-ink/95 backdrop-blur-md text-cream rounded-md px-5 py-3.5 shadow-lg flex items-center gap-3 pointer-events-auto max-w-md mx-auto"
          >
            <span className="text-body font-medium flex-1">{t.message}</span>
            {t.undo && (
              <button
                onClick={() => { t.undo?.(); useApp.getState().dismissToast(t.id); }}
                className="text-button text-sage-soft hover:text-sage-pale"
              >
                Undo
              </button>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
