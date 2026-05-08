import { Mic, Camera, Pencil, Star } from "@/components/icons";
import { cn } from "@/lib/cn";
import { type Memory } from "@/data/types";

const iconFor = (t: Memory["type"]) => (t === "voice" ? Mic : t === "photo" ? Camera : Pencil);

export function MemoryCard({ memory, onClick }: { memory: Memory; onClick?: () => void }) {
  const Icon = iconFor(memory.type);
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative w-full bg-warm-white-elevated rounded-lg p-5 text-left",
        "shadow-sm shadow-ring-soft",
        "transition-all duration-quick active:scale-[0.99] active:bg-sage-mist/40",
      )}
    >
      {memory.isMilestone && (
        <Star className="absolute top-4 right-4 w-4 h-4 text-sage" />
      )}
      <div className="flex items-start gap-4">
        <div className="w-9 h-9 rounded-sm bg-sage-mist flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-sage-deep" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-body font-semibold text-ink-warm">{memory.title}</span>
            <span className="text-caption text-stone-quiet">{formatDate(memory.date)}</span>
          </div>
          {memory.caption && (
            <p className="mt-2 text-body-serif italic font-serif text-ink-soft leading-snug">
              {memory.caption}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}
