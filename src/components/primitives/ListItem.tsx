import { type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ChevronRight } from "@/components/icons";

export function ListItem({
  icon,
  title,
  caption,
  trailing,
  onClick,
  showChevron = true,
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  caption?: ReactNode;
  trailing?: ReactNode;
  onClick?: () => void;
  showChevron?: boolean;
  className?: string;
}) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-4 px-5 py-4 text-left",
        onClick && "transition-colors duration-quick active:bg-sage-mist/70",
        className,
      )}
    >
      {icon && (
        <div className="shrink-0 w-9 h-9 rounded-sm bg-sage-mist text-sage-deep flex items-center justify-center">
          {icon}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="text-body font-semibold text-ink-warm truncate">{title}</div>
        {caption && (
          <div className="text-caption text-stone truncate mt-1">{caption}</div>
        )}
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
      {!trailing && showChevron && onClick && (
        <ChevronRight className="shrink-0 text-stone-soft w-4 h-4" />
      )}
    </Tag>
  );
}
