import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

type ScreenProps = {
  children: ReactNode;
  background?: "cream" | "cream-warm" | "rose";
  className?: string;
  withTabBar?: boolean;
};

const bgMap = {
  cream: "bg-page-warm",
  "cream-warm": "bg-page-warm-deep",
  rose: "bg-page-rose",
} as const;

export function Screen({ children, background = "cream", className, withTabBar }: ScreenProps) {
  return (
    <div
      className={cn(
        "min-h-dvh w-full flex flex-col relative",
        bgMap[background],
        "pt-[env(safe-area-inset-top)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex-1 flex flex-col",
          withTabBar && "pb-[calc(72px+env(safe-area-inset-bottom))]",
        )}
      >
        {children}
      </div>
    </div>
  );
}
