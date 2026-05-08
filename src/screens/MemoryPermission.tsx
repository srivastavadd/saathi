import { useNavigate } from "react-router-dom";
import { Screen } from "@/components/primitives/Screen";
import { Button } from "@/components/actions/Button";
import { useData } from "@/lib/data-store";

export default function MemoryPermission() {
  const navigate = useNavigate();
  const updatePreferences = useData((s) => s.updatePreferences);
  const completeOnboarding = useData((s) => s.completeOnboarding);

  function accept() {
    updatePreferences({ saveMemoriesQuietly: true });
    completeOnboarding();
    navigate("/today", { replace: true });
  }

  function decline() {
    updatePreferences({ saveMemoriesQuietly: false });
    completeOnboarding();
    navigate("/today", { replace: true });
  }

  return (
    <Screen background="cream-warm">
      <div className="flex-1 flex flex-col px-7 pt-24">
        <p className="text-eyebrow uppercase text-stone-quiet mb-2">One more thing</p>
        <h1 className="text-headline font-serif text-ink tracking-[-0.012em]">
          Save the small moments?
        </h1>
        <p className="mt-7 text-body-serif font-serif text-ink-soft leading-relaxed max-w-[32ch]">
          Childhood goes fast. We can quietly save little moments — a photo here, a voice note there — so you don't lose them.
        </p>
        <p className="mt-5 text-body text-ink-light/80 leading-relaxed">
          We'll never share them with anyone.
        </p>

        <div className="flex-1" />

        <div className="pb-9 space-y-3">
          <Button fullWidth onClick={accept}>Yes, save moments quietly</Button>
          <Button variant="secondary" fullWidth onClick={decline}>Not yet</Button>
          <Button variant="tertiary" fullWidth>How does this work?</Button>
        </div>
      </div>
    </Screen>
  );
}
