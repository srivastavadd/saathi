import { Screen } from "@/components/primitives/Screen";
import { TabBar } from "@/components/nav/TabBar";
import { FAB } from "@/components/nav/FAB";
import { MemoryCard } from "@/components/content/MemoryCard";
import { FeaturedMemory } from "@/components/content/FeaturedMemory";
import { Section } from "@/components/primitives/Section";
import { IllJar } from "@/components/illustrations";
import { motion } from "framer-motion";
import { useData } from "@/lib/data-store";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/lib/store";

export default function Memories() {
  const navigate = useNavigate();
  const openCapture = useApp((s) => s.openCaptureSheet);
  const memories = useData((s) => s.memories);
  const deleteMemory = useData((s) => s.deleteMemory);
  const showToast = useApp((s) => s.showToast);

  // Sort newest first
  const sorted = [...memories].sort(
    (a, b) => +new Date(b.createdAt ?? b.date) - +new Date(a.createdAt ?? a.date),
  );
  const featured = sorted[0];
  const rest = sorted.slice(1);
  const oneWeekAgo = Date.now() - 7 * 86_400_000;
  const thisWeek = rest.filter((m) => +new Date(m.createdAt ?? m.date) > oneWeekAgo);
  const earlier = rest.filter((m) => +new Date(m.createdAt ?? m.date) <= oneWeekAgo);

  function onMemoryTap(id: string) {
    if (confirm("Delete this memory? It can't be undone.")) {
      const m = memories.find((x) => x.id === id);
      deleteMemory(id);
      showToast("Memory deleted.", {
        undo: () => {
          if (m) useData.getState().addMemory(m);
          showToast("Restored.");
        },
      });
    }
  }

  if (memories.length === 0) {
    return (
      <Screen background="rose" withTabBar>
        <header className="px-7 pt-7 pb-2">
          <p className="text-eyebrow uppercase text-rose-deep mb-2">A quiet scrapbook</p>
          <h1 className="text-headline font-serif text-ink tracking-[-0.012em]">Memories</h1>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center px-7 pt-4">
          <IllJar className="w-[220px] h-[220px]" />
          <p className="mt-7 text-body-serif font-serif italic text-ink-soft text-center leading-relaxed">
            Childhood is short.
            <br />
            We'll help you save it.
          </p>
          <button
            onClick={openCapture}
            className="mt-9 text-button text-sage-deep"
          >
            + Add your first memory
          </button>
          <p className="mt-4 text-caption text-stone-quiet text-center">
            Voice notes, photos, or moments.
          </p>
        </main>
        <FAB />
        <TabBar />
      </Screen>
    );
  }

  return (
    <Screen background="rose" withTabBar>
      <header className="px-7 pt-7 pb-2">
        <p className="text-eyebrow uppercase text-rose-deep mb-2">A quiet scrapbook</p>
        <h1 className="text-headline font-serif text-ink tracking-[-0.012em]">Memories</h1>
      </header>

      <main className="flex-1 px-7">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3"
        >
          <FeaturedMemory memory={featured} />
        </motion.div>

        {thisWeek.length > 0 && (
          <Section label="This week">
            <div className="space-y-3">
              {thisWeek.map((m) => (
                <MemoryCard key={m.id} memory={m} onClick={() => onMemoryTap(m.id)} />
              ))}
            </div>
          </Section>
        )}

        {earlier.length > 0 && (
          <Section label="Earlier">
            <div className="space-y-3">
              {earlier.map((m) => (
                <MemoryCard key={m.id} memory={m} onClick={() => onMemoryTap(m.id)} />
              ))}
            </div>
          </Section>
        )}

        <p className="mt-9 text-caption text-stone-quiet text-center">
          Tap a memory to delete (long-press in real app).
        </p>

        <div className="h-24" />
      </main>

      <FAB />
      <TabBar />
    </Screen>
  );
}
