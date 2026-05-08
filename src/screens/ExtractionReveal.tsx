import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Screen } from "@/components/primitives/Screen";
import { Button } from "@/components/actions/Button";
import { Check, Circle } from "@/components/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useData } from "@/lib/data-store";
import { useApp } from "@/lib/store";
import { longDate } from "@/lib/date-utils";

type Phase = 1 | 2 | 3 | 4;

export default function ExtractionReveal() {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const showToast = useApp((s) => s.showToast);
  const vaccines = useData((s) => s.vaccines);
  const child = useData((s) => s.child);

  const [phase, setPhase] = useState<Phase>(1);
  const [count, setCount] = useState(0);
  const totalFound = vaccines.length;
  const nextUpcoming = vaccines.find((v) => !v.given);

  useEffect(() => {
    if (reduced) {
      const t = setTimeout(() => setPhase(4), 800);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => setPhase(2), 2400);
    const t2 = setTimeout(() => setPhase(3), 4800);
    const t3 = setTimeout(() => setPhase(4), 6800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [reduced]);

  useEffect(() => {
    if (phase !== 2 || reduced) return;
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= totalFound) { clearInterval(id); return c; }
        return c + 1;
      });
    }, 240);
    return () => clearInterval(id);
  }, [phase, reduced, totalFound]);

  function setReminderAndContinue() {
    showToast("Reminder set.");
    setTimeout(() => navigate("/onboarding/coparent"), 600);
  }

  return (
    <Screen>
      <div className="flex-1 px-7 pt-14 flex flex-col">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.div
              key="p1"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="w-52 h-64 rounded-lg bg-warm-white shadow-md shadow-ring opacity-50" aria-label="captured photo" />
              <div className="mt-10 w-20 h-0.5 rounded-full bg-sage-deep animate-calm-pulse" />
              <p className="mt-6 text-body font-serif italic text-sage-deep">Reading the card...</p>
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div
              key="p2"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="relative">
                <div className="absolute inset-0 -m-12 rounded-full bg-sage-soft/30 blur-2xl" />
                <div className="absolute inset-0 -m-6 rounded-full bg-sage-glow blur-md" />
                <span className="relative text-display-xl font-serif text-ink tabular-nums tracking-tight">
                  {count}
                </span>
              </div>
              <p className="mt-7 text-body-lg text-ink-soft">
                Found {count} vaccine{count === 1 ? "" : "s"} so far...
              </p>
            </motion.div>
          )}

          {phase >= 3 && (
            <motion.div
              key="p3"
              className="flex-1 flex flex-col"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-eyebrow uppercase text-stone-quiet mb-2">Saved</p>
              <h2 className="text-headline font-serif text-ink tracking-[-0.012em]">
                {child?.name ? `${child.name}'s vaccines` : "Vaccines"}
              </h2>
              <motion.ul
                className="mt-7 bg-warm-white-elevated rounded-lg shadow-sm shadow-ring-soft divide-y divide-putty-line max-h-[360px] overflow-y-auto"
                initial="initial"
                animate="animate"
                variants={{ animate: { transition: { staggerChildren: 0.04 } } }}
              >
                {vaccines.map((v) => (
                  <motion.li
                    key={v.id}
                    variants={{
                      initial: { opacity: 0, y: 4 },
                      animate: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-4 px-5 py-3.5"
                  >
                    {v.given ? (
                      <Check className="w-4 h-4 text-calm-green shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-putty-deep shrink-0" />
                    )}
                    <span className="flex-1 text-body font-medium text-ink-warm">{v.name}</span>
                    <span className="text-caption text-stone-quiet">
                      {v.given
                        ? new Date(v.date).toLocaleDateString(undefined, {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "to come"}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase === 4 && nextUpcoming && (
            <motion.aside
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 mb-9 bg-hero-sage rounded-2xl shadow-hero p-7 relative overflow-hidden"
            >
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-b from-white/40 to-transparent" />
              <p className="text-eyebrow uppercase text-sage-deep">Next vaccine</p>
              <h3 className="mt-3 text-headline font-serif text-ink tracking-[-0.012em]">
                {nextUpcoming.name} — due {longDate(nextUpcoming.date)}
              </h3>
              <p className="mt-3 text-body-lg text-ink-warm/85 leading-relaxed">
                We'll remind you 2 weeks before, 3 days before, and on the day.
              </p>
              <div className="mt-6 space-y-3">
                <Button fullWidth onClick={setReminderAndContinue}>Set the reminder</Button>
                <Button variant="tertiary" fullWidth onClick={() => navigate("/onboarding/coparent")}>
                  Edit dates
                </Button>
              </div>
            </motion.aside>
          )}
          {phase === 4 && !nextUpcoming && (
            <motion.aside
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 mb-9 bg-cream-warm rounded-2xl shadow-md p-7"
            >
              <p className="text-eyebrow uppercase text-stone-quiet">All caught up</p>
              <h3 className="mt-3 text-headline font-serif text-ink tracking-[-0.012em]">
                {child?.name ?? "Your child"} is up to date.
              </h3>
              <p className="mt-3 text-body-lg text-ink-soft leading-relaxed">
                Nothing new to remind you about right now.
              </p>
              <div className="mt-6">
                <Button fullWidth onClick={() => navigate("/onboarding/coparent")}>Continue</Button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </Screen>
  );
}
