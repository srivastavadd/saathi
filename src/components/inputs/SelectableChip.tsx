import { cn } from "@/lib/cn";
import { type ReactNode } from "react";

export function SelectableChip({
  children,
  onClick,
  selected = false,
  size = "md",
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  selected?: boolean;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full transition-all duration-quick ease-out-soft",
        size === "md" ? "px-5 py-3 text-body" : "px-6 h-14 text-body-lg",
        selected
          ? "bg-sage-pale text-sage-deep shadow-ring"
          : "bg-warm-white-elevated text-ink-warm shadow-ring-soft",
        "active:bg-sage-mist active:scale-[0.99]",
        className,
      )}
    >
      {children}
    </button>
  );
}
