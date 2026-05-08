import { Stethoscope } from "@/components/icons";
import { cn } from "@/lib/cn";

export function ActionCard({
  label,
  subtitle,
  onClick,
  emergency = false,
  className,
}: {
  label: string;
  subtitle?: string;
  onClick?: () => void;
  emergency?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "mt-3 w-full rounded-md p-4 text-left flex items-start gap-3",
        "transition-all duration-quick active:scale-[0.99] shadow-sm",
        emergency
          ? "bg-care-red-soft"
          : "bg-sage-tint shadow-ring-soft",
        className,
      )}
    >
      <div
        className={cn(
          "shrink-0 w-9 h-9 rounded-sm flex items-center justify-center",
          emergency ? "bg-care-red/15 text-care-red" : "bg-warm-white text-sage-deep",
        )}
      >
        <Stethoscope className="w-5 h-5" />
      </div>
      <div className="min-w-0 pt-0.5">
        <div
          className={cn(
            "text-body font-semibold",
            emergency ? "text-care-red" : "text-ink-warm",
          )}
        >
          {label}
        </div>
        {subtitle && <div className="text-caption text-ink-soft/70 mt-0.5">{subtitle}</div>}
      </div>
    </button>
  );
}
