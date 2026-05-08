import { type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, MoreDots, X } from "@/components/icons";
import { IconButton } from "@/components/actions/IconButton";
import { cn } from "@/lib/cn";

type Variant = "minimal" | "back" | "stepped" | "modal";

export function Header({
  variant = "back",
  title,
  step,
  totalSteps,
  onMore,
  onBack,
  trailing,
  className,
}: {
  variant?: Variant;
  title?: string;
  step?: number;
  totalSteps?: number;
  onMore?: () => void;
  onBack?: () => void;
  trailing?: ReactNode;
  className?: string;
}) {
  const navigate = useNavigate();
  const handleBack = onBack ?? (() => navigate(-1));

  if (variant === "minimal") {
    return (
      <header className={cn("h-12 flex items-center px-7", className)}>
        <span className="text-body-lg font-serif font-semibold text-ink tracking-tight">
          saathi
        </span>
      </header>
    );
  }

  return (
    <header className={cn("h-14 flex items-center justify-between px-3", className)}>
      <IconButton ariaLabel="Back" onClick={handleBack}>
        {variant === "modal" ? (
          <X className="w-6 h-6" />
        ) : (
          <ChevronLeft className="w-6 h-6" />
        )}
      </IconButton>

      <div className="flex-1 flex items-center justify-center gap-4">
        {title && (
          <h1 className="text-title font-semibold text-ink tracking-tight">{title}</h1>
        )}
        {variant === "stepped" && step != null && totalSteps && (
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1 rounded-full transition-all duration-quick",
                  i === step
                    ? "w-5 bg-sage"
                    : i < step
                      ? "w-1 bg-sage"
                      : "w-1 bg-putty-deep",
                )}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center">
        {trailing}
        {onMore && (
          <IconButton ariaLabel="More" onClick={onMore}>
            <MoreDots className="w-5 h-5" />
          </IconButton>
        )}
        {!onMore && !trailing && <div className="w-11 h-11" aria-hidden />}
      </div>
    </header>
  );
}
