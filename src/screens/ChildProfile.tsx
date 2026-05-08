import { useNavigate } from "react-router-dom";
import { Screen } from "@/components/primitives/Screen";
import { TabBar } from "@/components/nav/TabBar";
import { FAB } from "@/components/nav/FAB";
import { Section } from "@/components/primitives/Section";
import { Card } from "@/components/primitives/Card";
import { ListItem } from "@/components/primitives/ListItem";
import { Divider } from "@/components/primitives/Divider";
import { Avatar } from "@/components/content/Avatar";
import { Syringe, Pill, Document, Chart, Alert, Stethoscope } from "@/components/icons";
import { useData } from "@/lib/data-store";
import { ageInMonths, longDate, shortDate } from "@/lib/date-utils";
import { selectVaultCounts } from "@/lib/selectors";

export default function ChildProfile() {
  const navigate = useNavigate();
  const child = useData((s) => s.child);
  const caregivers = useData((s) => s.caregivers);
  const pediatrician = useData((s) => s.pediatrician);
  const reminders = useData((s) => s.reminders);
  // Re-render trigger via slice subs:
  const _vacs = useData((s) => s.vaccines);
  const _meds = useData((s) => s.medicines);
  const _docs = useData((s) => s.documents);

  if (!child) {
    return (
      <Screen withTabBar>
        <main className="flex-1 flex flex-col items-center justify-center px-7 text-center">
          <p className="text-eyebrow uppercase text-stone-quiet mb-3">No child yet</p>
          <h1 className="text-headline font-serif text-ink mb-3">
            Set up your child's space
          </h1>
          <p className="text-body-lg text-ink-soft max-w-[28ch] mb-7">
            Add a name and DOB and we'll create a vaccine schedule for you.
          </p>
          <button
            onClick={() => navigate("/onboarding/child")}
            className="text-button text-sage-deep"
          >
            Start setup
          </button>
        </main>
        <TabBar />
      </Screen>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const _ = [_vacs, _meds, _docs]; // satisfy lint
  const counts = selectVaultCounts();

  const upcoming = reminders
    .filter((r) => r.status === "pending")
    .sort((a, b) => +new Date(a.dueAt) - +new Date(b.dueAt))
    .slice(0, 3);

  return (
    <Screen withTabBar>
      <main className="flex-1 px-7 pt-7">
        {/* Profile block */}
        <div className="flex items-start gap-5">
          <Avatar name={child.name} size={72} className="!text-2xl" />
          <div className="pt-1">
            <p className="text-eyebrow uppercase text-stone-quiet">Your child</p>
            <h1 className="mt-1 text-headline font-serif text-ink tracking-[-0.012em]">
              {child.name}
            </h1>
            <p className="mt-1 text-body text-ink-soft">
              {ageInMonths(child.dob)} months · Born {longDate(child.dob)}
            </p>
            <p className="text-caption text-stone-quiet mt-1">
              {child.bloodGroup ?? "Blood group not set"} ·{" "}
              {child.allergies && child.allergies.length > 0
                ? child.allergies.join(", ")
                : "No allergies recorded"}
            </p>
            <button
              onClick={() => navigate("/onboarding/child")}
              className="mt-3 text-button text-sage-deep"
            >
              Edit profile
            </button>
          </div>
        </div>

        {/* Vault */}
        <Section label="Vault">
          <Card className="!p-0">
            <ListItem
              icon={<Syringe className="w-5 h-5" />}
              title="Vaccines"
              caption={
                counts.totalVaccines === 0
                  ? "No vaccines recorded yet"
                  : `${counts.givenCount} of ${counts.totalVaccines} given${
                      counts.nextVaccine
                        ? ` · Next: ${counts.nextVaccine.name} ${shortDate(counts.nextVaccine.date)}`
                        : ""
                    }`
              }
              onClick={() => navigate("/aarav/vaccines")}
            />
            <Divider />
            <ListItem
              icon={<Pill className="w-5 h-5" />}
              title="Medicines"
              caption={
                counts.activeMedCount === 0
                  ? "No active medicines"
                  : `${counts.activeMedCount} active${counts.activeMedName ? ` · ${counts.activeMedName}` : ""}`
              }
              onClick={() => navigate("/aarav/medicines")}
            />
            <Divider />
            <ListItem
              icon={<Document className="w-5 h-5" />}
              title="Documents"
              caption={
                counts.documentCount === 0
                  ? "Nothing saved yet"
                  : `${counts.documentCount} saved${counts.lastDocumentRelative ? ` · last ${counts.lastDocumentRelative}` : ""}`
              }
              onClick={() => navigate("/aarav/documents")}
            />
            <Divider />
            <ListItem
              icon={<Chart className="w-5 h-5" />}
              title="Growth"
              caption="No entries yet"
              onClick={() => navigate("/aarav/growth")}
            />
            <Divider />
            <ListItem
              icon={<Alert className="w-5 h-5 text-warm-gold" />}
              title="Allergies & blood group"
              caption={`${child.bloodGroup ?? "Not set"} · ${
                child.allergies && child.allergies.length > 0 ? child.allergies.join(", ") : "None recorded"
              }`}
              onClick={() => navigate("/aarav/allergies")}
            />
          </Card>
        </Section>

        {/* Coming up */}
        {upcoming.length > 0 && (
          <Section label="Coming up">
            <Card className="!p-0">
              {upcoming.map((r, i) => (
                <div key={r.id}>
                  <ListItem title={r.title} caption={shortDate(r.dueAt)} showChevron={false} />
                  {i < upcoming.length - 1 && <Divider />}
                </div>
              ))}
            </Card>
          </Section>
        )}

        {/* People */}
        <Section label="People">
          <div className="space-y-3">
            {caregivers.length === 0 ? (
              <Card variant="quiet" className="!p-4">
                <p className="text-body text-stone-quiet text-center">
                  No co-parents added yet.
                </p>
              </Card>
            ) : (
              caregivers.map((c) => (
                <Card key={c.id} className="!p-4 flex items-center gap-4">
                  <Avatar name={c.name} size={44} />
                  <div className="flex-1">
                    <div className="text-body font-semibold text-ink-warm">{c.name}</div>
                    <div className="text-caption text-stone-quiet capitalize">
                      {c.role}
                      {c.pendingInvite ? " · pending invite" : ""}
                    </div>
                  </div>
                  {c.pendingInvite && <span className="w-2 h-2 rounded-full bg-warm-gold" />}
                </Card>
              ))
            )}
            <button
              onClick={() => navigate("/onboarding/coparent")}
              className="w-full text-button text-sage-deep text-left px-1 py-2"
            >
              + Invite a caregiver
            </button>
          </div>

          {pediatrician && (
            <div className="mt-5">
              <Card variant="standard" elevation="sm" className="!p-4 flex items-center gap-4 bg-sage-mist">
                <div className="w-11 h-11 rounded-full bg-sage-pale text-sage-deep flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-body font-semibold text-ink-warm">{pediatrician.name}</div>
                  <div className="text-caption text-stone-quiet">
                    {pediatrician.clinic} · Tap to call
                  </div>
                </div>
                <a
                  href={`tel:${pediatrician.phone.replace(/\s+/g, "")}`}
                  className="text-button text-sage-deep px-3"
                >
                  Call
                </a>
              </Card>
            </div>
          )}
        </Section>

        <div className="h-24" />
      </main>

      <FAB />
      <TabBar />
    </Screen>
  );
}
