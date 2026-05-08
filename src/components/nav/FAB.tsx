import { Plus } from "@/components/icons";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/cn";

export function FAB({ className }: { className?: string }) {
  const open = useApp((s) => s.openCaptureSheet);
  return (
    <button
      onClick={open}
      aria-label="Capture"
      className={cn(
        "fixed z-40 right-6 bottom-[calc(72px+env(safe-area-inset-bottom)+12px)]",
        "w-14 h-14 rounded-full bg-btn-sage text-cream shadow-fab",
        "flex items-center justify-center",
        "transition-all duration-quick ease-out-soft",
        "active:bg-btn-sage-press active:scale-95",
        className,
      )}
    >
      <Plus className="w-6 h-6 stroke-[1.8]" />
    </button>
  );
}
