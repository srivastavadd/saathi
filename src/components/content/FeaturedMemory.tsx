import { type Memory } from "@/data/types";
import { motion } from "framer-motion";
import { Star } from "@/components/icons";

export function FeaturedMemory({ memory }: { memory: Memory }) {
  return (
    <motion.article
      initial={{ scale: 0.985, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bg-card-rose rounded-2xl shadow-lg p-6 relative overflow-hidden"
    >
      {/* Top highlight */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-b from-white/45 to-transparent"
      />

      <div className="flex items-center gap-2 mb-4">
        <Star className="w-3.5 h-3.5 text-rose-deep" />
        <span className="text-eyebrow uppercase text-rose-deep">Today, last year</span>
      </div>

      <div className="aspect-[4/5] w-full bg-rose-mist rounded-xl overflow-hidden flex items-center justify-center">
        <span className="text-caption italic text-rose-deep/50">photo placeholder</span>
      </div>

      <p className="mt-5 font-serif italic text-body-serif text-ink leading-snug">
        {memory.caption}
      </p>
      <p className="mt-2 text-caption text-rose-deep/70">
        {new Date(memory.date).toLocaleDateString(undefined, {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
    </motion.article>
  );
}
