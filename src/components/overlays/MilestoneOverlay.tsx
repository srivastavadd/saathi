import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/lib/store";
import { Star } from "@/components/icons";

export function MilestoneOverlay() {
  const milestone = useApp((s) => s.milestoneOverlay);
  return (
    <AnimatePresence>
      {milestone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 bg-page-warm flex flex-col items-center justify-center"
          onClick={() => useApp.getState().clearMilestone()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative"
          >
            <div className="absolute inset-0 -m-12 rounded-full bg-sage-soft/35 blur-2xl" />
            <div className="absolute inset-0 -m-6 rounded-full bg-sage-glow blur-md" />
            <Star className="relative w-12 h-12 text-sage-deep stroke-[1.3]" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="mt-8 text-body-serif italic text-ink-soft/80 font-serif"
          >
            A milestone, saved.
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            className="mt-3 text-headline font-serif text-ink tracking-tight"
          >
            {milestone.name}
          </motion.h2>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
