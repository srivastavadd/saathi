import { Button } from "@/components/actions/Button";
import { cn } from "@/lib/cn";
import { type Hero } from "@/data/types";

export function HeroCard({
  hero,
  onPrimary,
  onSecondary,
  className,
}: {
  hero: Hero;
  onPrimary?: () => void;
  onSecondary?: () => void;
  className?: string;
}) {
  const isQuiet = hero.kind === "quiet_day";

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-2xl",
        // Quiet day: cream-warm gradient. Active: sage gradient with paper lift.
        isQuiet ? "bg-page-warm-deep shadow-md" : "bg-hero-sage shadow-hero",
        "p-7",
        className,
      )}
    >
      {/* Subtle highlight at top edge — paper lift illusion */}
      {!isQuiet && (
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-b from-white/40 to-transparent"
        />
      )}

      <h2
        className={cn(
          "text-ink",
          isQuiet ? "font-serif italic text-headline" : "font-semibold text-headline",
        )}
      >
        {hero.title}
      </h2>

      <p
        className={cn(
          "mt-3",
          isQuiet
            ? "text-body-serif font-serif text-ink-soft"
            : "text-body-lg text-ink-warm/85",
        )}
      >
        {hero.body}
      </p>

      {hero.lastGiven && (
        <p className="mt-5 text-caption italic text-ink-soft/70">{hero.lastGiven}</p>
      )}

      {hero.action && (
        <div className="mt-6 space-y-3">
          <Button variant="primary" fullWidth onClick={onPrimary}>
            {hero.action.primaryLabel}
          </Button>
          {hero.action.secondaryLabel && (
            <Button variant="secondary" fullWidth size="md" onClick={onSecondary}>
              {hero.action.secondaryLabel}
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
