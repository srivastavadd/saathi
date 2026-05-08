import { Screen } from "@/components/primitives/Screen";
import { Header } from "@/components/nav/Header";
import { Section } from "@/components/primitives/Section";
import { Card } from "@/components/primitives/Card";
import { Divider } from "@/components/primitives/Divider";
import { Check, Circle } from "@/components/icons";
import { useData } from "@/lib/data-store";
import { useApp } from "@/lib/store";
import { longDate } from "@/lib/date-utils";

export default function VaccinesList() {
  const vaccines = useData((s) => s.vaccines);
  const markGiven = useData((s) => s.markVaccineGiven);
  const unmarkGiven = useData((s) => s.unmarkVaccineGiven);
  const showToast = useApp((s) => s.showToast);

  const given = vaccines.filter((v) => v.given);
  const upcoming = vaccines.filter((v) => !v.given);

  function handleToggle(id: string, currentlyGiven: boolean) {
    if (currentlyGiven) {
      unmarkGiven(id);
      showToast("Marked as not given.");
    } else {
      markGiven(id);
      showToast("Marked as given.", {
        undo: () => { unmarkGiven(id); showToast("Restored."); },
      });
    }
  }

  if (vaccines.length === 0) {
    return (
      <Screen>
        <Header title="Vaccines" />
        <main className="flex-1 flex flex-col items-center justify-center px-7 text-center">
          <p className="text-body-serif font-serif italic text-ink-soft leading-relaxed max-w-[24ch]">
            No vaccines on file yet. Set up your child's space to get started.
          </p>
        </main>
      </Screen>
    );
  }

  return (
    <Screen>
      <Header title="Vaccines" onMore={() => {}} />
      <main className="flex-1 px-7 pt-2">
        {given.length > 0 && (
          <Section label="Given">
            <Card className="!p-0">
              {given.map((v, i) => (
                <div key={v.id}>
                  <button
                    onClick={() => handleToggle(v.id, true)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left active:bg-sage-mist/60 transition-colors duration-quick"
                  >
                    <Check className="w-4 h-4 text-calm-green shrink-0" />
                    <span className="flex-1 text-body font-medium text-ink-warm">{v.name}</span>
                    <span className="text-caption text-stone-quiet">{longDate(v.date)}</span>
                  </button>
                  {i < given.length - 1 && <Divider />}
                </div>
              ))}
            </Card>
          </Section>
        )}

        {upcoming.length > 0 && (
          <Section label="Coming up">
            <Card className="!p-0">
              {upcoming.map((v, i) => (
                <div key={v.id}>
                  <button
                    onClick={() => handleToggle(v.id, false)}
                    className="flex w-full items-start gap-4 px-5 py-4 text-left active:bg-sage-mist/60 transition-colors duration-quick"
                  >
                    <Circle className="w-4 h-4 text-putty-deep shrink-0 mt-1" />
                    <div className="flex-1">
                      <div className="text-body font-medium text-ink-warm">{v.name}</div>
                      {v.reminderSet && (
                        <div className="text-caption text-sage-deep mt-1">Reminder set</div>
                      )}
                    </div>
                    <span className="text-caption text-stone-quiet">{longDate(v.date)}</span>
                  </button>
                  {i < upcoming.length - 1 && <Divider />}
                </div>
              ))}
            </Card>
          </Section>
        )}

        <div className="mt-9 px-2">
          <p className="text-caption text-stone-quiet">Schedule from: IAP 2024</p>
          <button className="mt-2 text-button text-sage-deep">Edit schedule</button>
        </div>

        <p className="text-caption text-stone-quiet mt-7">
          Tap any row to toggle given / not given.
        </p>

        <div className="h-12" />
      </main>
    </Screen>
  );
}
