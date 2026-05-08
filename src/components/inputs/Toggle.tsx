import { cn } from "@/lib/cn";

export function Toggle({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  className?: string;
}) {
  return (
    <label className={cn("flex items-center gap-3 cursor-pointer", className)}>
      {label && <span className="text-body text-ink-warm flex-1">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative w-12 h-7 rounded-full transition-colors duration-standard ease-out-soft",
          checked ? "bg-sage" : "bg-putty-deep",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 w-6 h-6 rounded-full bg-warm-white shadow-sm transition-all duration-standard ease-out-soft",
            checked ? "left-[22px]" : "left-0.5",
          )}
        />
      </button>
    </label>
  );
}
