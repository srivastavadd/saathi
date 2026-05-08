import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "tertiary";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: cn(
    "bg-btn-sage text-cream",
    "shadow-[0_2px_4px_rgba(95,114,83,0.20),inset_0_1px_0_rgba(255,255,255,0.18)]",
    "active:bg-btn-sage-press active:shadow-[0_1px_2px_rgba(95,114,83,0.20)] active:translate-y-px",
    "disabled:bg-sage/35 disabled:shadow-none disabled:text-cream/80",
  ),
  secondary: cn(
    "bg-warm-white-elevated text-sage-deep",
    "shadow-[inset_0_0_0_1.5px_#7A8A6C,0_1px_2px_rgba(122,138,108,0.08)]",
    "active:bg-sage-mist",
    "disabled:opacity-50",
  ),
  tertiary: cn(
    "bg-transparent text-sage-deep",
    "active:text-sage-shadow",
    "disabled:opacity-40",
  ),
};

const sizeClasses: Record<Size, string> = {
  sm: "h-10 px-4 text-body",
  md: "h-12 px-5 text-body-lg",
  lg: "h-14 px-7 text-button",
};

type Props = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

export function Button({
  variant = "primary",
  size = "lg",
  fullWidth,
  loading,
  loadingLabel,
  className,
  disabled,
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      {...rest}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap",
        "rounded-md font-semibold tracking-[-0.005em]",
        "transition-all duration-quick ease-out-soft",
        sizeClasses[size],
        variantClasses[variant],
        fullWidth && "w-full",
        className,
      )}
    >
      {loading ? loadingLabel ?? children : children}
    </button>
  );
}
