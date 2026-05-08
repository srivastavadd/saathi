import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Props = {
  label?: string;
  error?: string;
  helper?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export const DatePicker = forwardRef<HTMLInputElement, Props>(
  ({ label, error, helper, className, ...rest }, ref) => {
    return (
      <label className="block">
        {label && (
          <span className="block text-label uppercase text-stone-quiet mb-2">{label}</span>
        )}
        <input
          ref={ref}
          type="date"
          {...rest}
          className={cn(
            "w-full bg-warm-white-elevated text-ink-warm placeholder-stone-quiet",
            "h-14 px-5 rounded-md text-body-lg",
            "shadow-ring-soft transition-all duration-quick",
            "focus:outline-none focus:shadow-[inset_0_0_0_1.5px_#7A8A6C,0_0_0_3px_rgba(122,138,108,0.12)]",
            error && "shadow-[inset_0_0_0_1.5px_#C8956A]",
            className,
          )}
        />
        {(error || helper) && (
          <span
            className={cn(
              "block mt-2 text-caption",
              error ? "text-soft-amber" : "text-stone-quiet",
            )}
          >
            {error || helper}
          </span>
        )}
      </label>
    );
  },
);
DatePicker.displayName = "DatePicker";
