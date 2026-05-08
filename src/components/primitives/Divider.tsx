import { cn } from "@/lib/cn";
export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px bg-putty-line mx-5", className)} />;
}
