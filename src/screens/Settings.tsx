import { Screen } from "@/components/primitives/Screen";
import { TabBar } from "@/components/nav/TabBar";
import { Section } from "@/components/primitives/Section";
import { Card } from "@/components/primitives/Card";
import { ListItem } from "@/components/primitives/ListItem";
import { Divider } from "@/components/primitives/Divider";
import { Avatar } from "@/components/content/Avatar";
import { useApp } from "@/lib/store";
import { useData } from "@/lib/data-store";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();
  const showMilestone = useApp((s) => s.showMilestone);
  const showToast = useApp((s) => s.showToast);

  const child = useData((s) => s.child);
  const caregivers = useData((s) => s.caregivers);
  const pediatrician = useData((s) => s.pediatrician);
  const memoriesCount = useData((s) => s.memories.length);
  const documentsCount = useData((s) => s.documents.length);
  const checkinsCount = useData((s) => s.wellnessCheckins.length);
  const preferences = useData((s) => s.preferences);
  const seedDemoData = useData((s) => s.seedDemoData);
  const resetAll = useData((s) => s.resetAll);

  function handleSeed() {
    if (
      child &&
      !confirm("This will replace your current data with demo data. Continue?")
    ) return;
    seedDemoData();
    showToast("Demo data loaded.");
    setTimeout(() => navigate("/today"), 600);
  }

  function handleReset() {
    if (!confirm("This deletes everything. Continue?")) return;
    resetAll();
    showToast("Reset complete.");
    setTimeout(() => navigate("/welcome", { replace: true }), 600);
  }

  return (
    <Screen withTabBar>
      <header className="px-7 pt-7 pb-2">
        <p className="text-eyebrow uppercase text-stone-quiet mb-2">Yours to control</p>
        <h1 className="text-headline font-serif text-ink tracking-[-0.012em]">Settings</h1>
      </header>

      <main className="flex-1 px-7">
        <Card variant="standard" elevation="sm" className="!p-4 flex items-center gap-4 mt-3">
          <Avatar name={child?.name ?? "?"} size={52} />
          <div>
            <div className="text-body-lg font-semibold text-ink-warm">
              {child ? `${child.name}'s parent` : "No child set up"}
            </div>
            <div className="text-caption text-stone-quiet">
              {memoriesCount} memories · {documentsCount} documents · {checkinsCount} check-ins
            </div>
          </div>
        </Card>

        <Section label="Your family">
          <Card className="!p-0">
            <ListItem
              title="Caregivers"
              caption={
                caregivers.length === 0
                  ? "None added yet"
                  : caregivers
                      .map((c) => `${c.name}${c.pendingInvite ? " · pending" : ""}`)
                      .join(", ")
              }
              trailing={
                caregivers.some((c) => c.pendingInvite) ? (
                  <span className="w-2 h-2 rounded-full bg-warm-gold mr-2" />
                ) : undefined
              }
              onClick={() => navigate("/onboarding/coparent")}
            />
            <Divider />
            <ListItem
              title="Children"
              caption={child ? `${child.name}` : "None"}
              onClick={() => navigate("/aarav")}
            />
            <Divider />
            <ListItem
              title="Pediatrician"
              caption={
                pediatrician
                  ? `${pediatrician.name} · ${pediatrician.clinic}`
                  : "Not set"
              }
              onClick={() => {}}
            />
          </Card>
        </Section>

        <Section label="How Saathi talks to you">
          <Card className="!p-0">
            <ListItem
              title="Notifications"
              caption={`${preferences.notificationsPerWeek} per week · Quiet ${preferences.quietHoursStart}:00 - ${preferences.quietHoursEnd}:00`}
              onClick={() => {}}
            />
            <Divider />
            <ListItem
              title="Voice & tone"
              caption={preferences.voiceTone === "calm" ? "Calm (default)" : preferences.voiceTone}
              onClick={() => {}}
            />
            <Divider />
            <ListItem
              title="Save memories quietly"
              caption={preferences.saveMemoriesQuietly ? "Enabled" : "Disabled"}
              onClick={() => {
                useData
                  .getState()
                  .updatePreferences({ saveMemoriesQuietly: !preferences.saveMemoriesQuietly });
                showToast(
                  preferences.saveMemoriesQuietly
                    ? "Quiet save disabled."
                    : "Quiet save enabled.",
                );
              }}
            />
          </Card>
        </Section>

        <Section label="Your data">
          <Card className="!p-0">
            <ListItem
              title="Privacy & data"
              caption="Stored locally on this device"
              onClick={() => {}}
            />
            <Divider />
            <ListItem title="Export everything" caption="As PDF or zip" onClick={() => {}} />
            <Divider />
            <ListItem
              title="Delete my account"
              caption="Permanent"
              onClick={handleReset}
            />
          </Card>
        </Section>

        <Section label="Demo">
          <Card className="!p-0">
            <ListItem
              title="Load demo data"
              caption="Aarav, vaccines, memories, medicines"
              onClick={handleSeed}
            />
            <Divider />
            <ListItem
              title="Trigger milestone overlay"
              caption="See the celebration moment"
              onClick={() => showMilestone("First steps")}
            />
            <Divider />
            <ListItem
              title="Replay extraction wow"
              caption="The 7-second magic"
              onClick={() => navigate("/onboarding/extract")}
            />
            <Divider />
            <ListItem
              title="Reset everything"
              caption="Wipe local data"
              onClick={handleReset}
            />
          </Card>
        </Section>

        <div className="px-0 mt-12 mb-12 flex flex-col items-center gap-3">
          <button
            onClick={handleReset}
            className="text-button text-sage-deep"
          >
            Sign out
          </button>
          <span className="text-caption text-stone-quiet">v0.3.0 · local-only</span>
        </div>
      </main>

      <TabBar />
    </Screen>
  );
}
