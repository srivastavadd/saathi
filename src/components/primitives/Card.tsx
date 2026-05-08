import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "standard" | "quiet" | "warm" | "rose" | "elevated";
type Elevation = "none" | "xs" | "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  standard: "bg-warm-white shadow-ring-soft",
  quiet: "bg-putty/60",
  warm: "bg-cream-warm shadow-ring-soft",
  rose: "bg-rose-soft",
  elevated: "bg-warm-white-elevated shadow-ring",
};

const elevationClasses: Record<Elevation, string> = {
  none: "",
  xs: "shadow-xs",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
};

export function Card({
  variant = "standard",
  elevation = "sm",
  children,
  className,
  onClick,
}: {
  variant?: Variant;
  elevation?: Elevation;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      onClick={onClick}
      className={cn(
        "block w-full text-left rounded-lg p-5",
        variantClasses[variant],
        elevationClasses[elevation],
        onClick && "transition-all duration-quick ease-out-soft active:scale-[0.995] active:bg-sage-mist",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
