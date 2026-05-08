import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Section({
  label,
  children,
  className,
}: {
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mt-9", className)}>
      {label && (
        <h2 className="text-eyebrow uppercase text-stone-quiet mb-4 px-7">
          {label}
        </h2>
      )}
      <div>{children}</div>
    </section>
  );
}
