import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Screen } from "@/components/primitives/Screen";
import { Button } from "@/components/actions/Button";
import { IllWelcome } from "@/components/illustrations";
import { useData } from "@/lib/data-store";

export default function Welcome() {
  const navigate = useNavigate();
  const setHasSeenWelcome = useData((s) => s.setHasSeenWelcome);

  function start() {
    setHasSeenWelcome();
    navigate("/onboarding/child");
  }

  return (
    <Screen>
      <header className="px-7 pt-7">
        <span className="text-body-lg font-serif font-semibold text-ink tracking-[-0.01em]">
          saathi
        </span>
      </header>

      <div className="flex-1 flex flex-col px-7 pt-2">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mt-2"
        >
          <IllWelcome className="w-[280px] h-[280px]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 text-display-xl font-serif text-ink tracking-[-0.02em]"
        >
          We hold what
          <br />
          you can't carry.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-5 text-body-lg text-ink-soft leading-[1.6] max-w-[28ch]"
        >
          A calm second brain for parents — so you can be present for what matters.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-7 text-caption text-stone-quiet self-start text-left leading-relaxed"
        >
          Built with paediatricians.
          <br />
          Your data stays yours.
        </motion.p>

        <div className="flex-1" />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="pb-9 space-y-3"
        >
          <Button fullWidth onClick={start}>Set up your child's space</Button>
          <Button variant="tertiary" fullWidth onClick={() => navigate("/signin")}>
            I already have an account
          </Button>
        </motion.div>
      </div>
    </Screen>
  );
}
