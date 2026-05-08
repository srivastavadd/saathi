import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function IconTile({
  icon,
  title,
  caption,
  size = "md",
  onClick,
  className,
}: {
  icon: ReactNode;
  title: string;
  caption?: string;
  size?: "md" | "lg";
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group bg-warm-white-elevated rounded-lg text-left flex flex-col gap-3",
        "shadow-sm shadow-ring-soft",
        size === "md" ? "min-h-[88px] p-5" : "min-h-[120px] p-6",
        "transition-all duration-quick ease-out-soft",
        "active:bg-sage-mist active:scale-[0.98]",
        className,
      )}
    >
      <div className="w-9 h-9 rounded-sm bg-sage-mist text-sage-deep flex items-center justify-center transition-colors duration-quick group-active:bg-sage-pale">
        {icon}
      </div>
      <div>
        <div className="text-body font-semibold text-ink-warm leading-tight">{title}</div>
        {caption && <div className="text-caption text-stone-quiet mt-1">{caption}</div>}
      </div>
    </button>
  );
}
