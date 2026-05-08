import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ChatBubble({
  role,
  children,
  className,
}: {
  role: "user" | "assistant";
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full mb-5",
        role === "user" ? "justify-end" : "justify-start",
        className,
      )}
    >
      <div
        className={cn(
          role === "user"
            ? "bg-warm-white-elevated text-ink-warm text-body-lg rounded-lg rounded-tr-sm max-w-[78%] px-5 py-3.5 shadow-xs shadow-ring-soft"
            : "text-ink-soft text-body-serif font-serif max-w-[92%] py-2 leading-[1.7]",
        )}
      >
        {children}
      </div>
    </div>
  );
}
