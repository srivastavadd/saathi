import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function QuietCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("bg-putty/50 rounded-md px-5 py-4 text-body text-stone-quiet", className)}>
      {children}
    </div>
  );
}
