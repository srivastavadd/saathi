import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function IconButton({
  children,
  ariaLabel,
  className,
  variant = "ghost",
  ...rest
}: {
  children: ReactNode;
  ariaLabel: string;
  variant?: "ghost" | "filled";
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label">) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      {...rest}
      className={cn(
        "inline-flex items-center justify-center w-11 h-11 rounded-sm text-ink-warm",
        "transition-all duration-quick ease-out-soft",
        variant === "filled" && "bg-warm-white shadow-xs",
        "active:bg-sage-pale/60 active:scale-95",
        className,
      )}
    >
      {children}
    </button>
  );
}
