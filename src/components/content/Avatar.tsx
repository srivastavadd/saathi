import { cn } from "@/lib/cn";

export function Avatar({
  name,
  size = 32,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const initial = name.trim()[0]?.toUpperCase() ?? "?";
  return (
    <div
      style={{ width: size, height: size }}
      className={cn(
        "rounded-full bg-sage-mist text-sage-deep font-serif font-semibold",
        "flex items-center justify-center shrink-0 shadow-ring-soft",
        className,
      )}
    >
      <span style={{ fontSize: size * 0.42 }}>{initial}</span>
    </div>
  );
}
