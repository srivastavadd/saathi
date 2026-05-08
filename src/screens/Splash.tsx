import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Screen } from "@/components/primitives/Screen";
import { useData } from "@/lib/data-store";
import { useHydration } from "@/hooks/useHydration";

export default function Splash() {
  const navigate = useNavigate();
  const hydrated = useHydration();
  const onboardingComplete = useData((s) => s.onboardingComplete);

  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => {
      navigate(onboardingComplete ? "/today" : "/welcome", { replace: true });
    }, 1400);
    return () => clearTimeout(t);
  }, [hydrated, onboardingComplete, navigate]);

  return (
    <Screen>
      <div className="flex-1 flex flex-col items-center justify-center px-7">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="absolute inset-0 -m-8 rounded-full bg-sage-glow blur-2xl" />
          <svg
            viewBox="0 0 64 64"
            className="relative w-14 h-14 text-sage-deep"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 32 Q32 14 48 32 Q32 50 16 32 Z" />
            <path d="M32 14 Q32 32 32 50" strokeOpacity="0.4" strokeDasharray="2 4" />
          </svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="mt-7 text-display font-serif text-ink tracking-[-0.02em]"
        >
          saathi
        </motion.h1>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="px-7 pb-12 text-caption text-stone-quiet text-center leading-relaxed"
      >
        Built with paediatricians.
        <br />
        Your data stays yours.
      </motion.p>
    </Screen>
  );
}
