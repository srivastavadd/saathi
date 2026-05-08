import { Screen } from "@/components/primitives/Screen";
import { Header } from "@/components/nav/Header";
import { Button } from "@/components/actions/Button";
import { Sparkle, SpeechBubble, Check } from "@/components/icons";
import { useApp } from "@/lib/store";
import { useNavigate } from "react-router-dom";
import { useData } from "@/lib/data-store";

export default function DocumentDetail() {
  const showToast = useApp((s) => s.showToast);
  const navigate = useNavigate();
  const addDocument = useData((s) => s.addDocument);
  const child = useData((s) => s.child);
  const vaccines = useData((s) => s.vaccines);

  const givenCount = vaccines.filter((v) => v.given).length;
  const upcomingCount = vaccines.filter((v) => !v.given).length;
  const next = vaccines.find((v) => !v.given);

  function looksOk() {
    addDocument({
      name: "Vaccine card",
      type: "vaccine_card",
      source: "Apollo Cradle",
      extractedSummary: `${vaccines.length} vaccines · ${givenCount} given · ${upcomingCount} upcoming`,
    });
    showToast(
      child
        ? `Saved to ${child.name}'s vault. Reminders set.`
        : "Saved to vault.",
    );
    setTimeout(() => navigate(-1), 700);
  }

  return (
    <Screen>
      <Header onMore={() => {}} />
      <main className="flex-1 px-7 pb-12">
        <div className="aspect-video w-full bg-warm-white-elevated rounded-xl shadow-xs shadow-ring-soft flex items-center justify-center text-stone-soft">
          <span className="text-caption italic">document thumbnail</span>
        </div>

        <div className="mt-5">
          <p className="text-eyebrow uppercase text-stone-quiet mb-1">A document</p>
          <h1 className="text-headline font-serif text-ink tracking-[-0.012em]">
            Vaccine card
          </h1>
          <p className="text-caption text-stone-quiet mt-1">Apollo Cradle · today</p>
        </div>

        <article className="mt-7 bg-hero-sage-soft rounded-2xl shadow-sm shadow-ring-soft p-6 relative overflow-hidden">
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-b from-white/35 to-transparent" />
          <div className="flex items-center gap-2 text-eyebrow uppercase text-sage-deep">
            <Sparkle className="w-4 h-4" />
            <span>What we found</span>
          </div>
          <ul className="mt-4 space-y-2.5 text-body text-ink-soft">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-calm-green shrink-0 mt-1" />{" "}
              {vaccines.length} vaccines ({givenCount} given, {upcomingCount} due)
            </li>
            {next && (
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-calm-green shrink-0 mt-1" /> Next: {next.name}
              </li>
            )}
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-calm-green shrink-0 mt-1" /> Brand: Serum Institute
            </li>
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button variant="secondary" size="md" fullWidth>Review</Button>
            <Button size="md" fullWidth onClick={looksOk}>Looks ok</Button>
          </div>
        </article>

        <article className="mt-5 bg-cream-warm rounded-2xl p-6 shadow-xs shadow-ring-soft">
          <div className="flex items-center gap-2 text-eyebrow uppercase text-stone-quiet">
            <SpeechBubble className="w-4 h-4" />
            <span>In plain language</span>
          </div>
          <p className="mt-4 text-body-serif font-serif italic text-ink-soft leading-[1.7]">
            {child?.name ?? "Your child"} has had all the vaccines expected for their age so far. The next one ({next?.name ?? "MMR"}) protects against common childhood illnesses. We've set a reminder for 2 weeks before the due date.
          </p>
          <button className="mt-6 text-button text-sage-deep">
            Ask a question about this
          </button>
        </article>
      </main>
    </Screen>
  );
}
