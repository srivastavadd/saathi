import { NavLink } from "react-router-dom";
import { Home, User, SpeechBubble, Folder, Settings } from "@/components/icons";
import { cn } from "@/lib/cn";

const tabs = [
  { to: "/today", label: "Today", icon: Home },
  { to: "/aarav", label: "Aarav", icon: User },
  { to: "/ask", label: "Ask", icon: SpeechBubble },
  { to: "/memories", label: "Memories", icon: Folder },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function TabBar() {
  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-30",
        "pb-[env(safe-area-inset-bottom)]",
        "pointer-events-none",
      )}
    >
      <nav
        className={cn(
          "pointer-events-auto mx-auto max-w-[440px]",
          "mx-4 mb-3 rounded-2xl",
          "bg-warm-white-elevated/80 backdrop-blur-md",
          "shadow-lg shadow-ring-soft",
          "h-[60px]",
          "flex items-center justify-around px-2",
        )}
        role="tablist"
      >
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "relative flex flex-col items-center justify-center gap-1 flex-1 h-full",
                "text-tab-label transition-all duration-quick",
                "rounded-xl",
                isActive ? "text-sage-deep" : "text-stone-quiet",
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    aria-hidden
                    className="absolute inset-x-3 top-1.5 h-0.5 rounded-full bg-sage"
                  />
                )}
                <Icon
                  className={cn(
                    "w-[22px] h-[22px] transition-all duration-quick",
                    isActive && "stroke-[1.8]",
                  )}
                />
                <span className="font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
