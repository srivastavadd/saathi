import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { Screen } from "@/components/primitives/Screen";
import { TabBar } from "@/components/nav/TabBar";
import { FAB } from "@/components/nav/FAB";
import { HeroCard } from "@/components/content/HeroCard";
import { QuietCard } from "@/components/content/QuietCard";
import { IconTile } from "@/components/nav/IconTile";
import { Camera, Mic, ChevronRight, ChevronDown } from "@/components/icons";
import { Section } from "@/components/primitives/Section";
import { Card } from "@/components/primitives/Card";
import { Divider } from "@/components/primitives/Divider";
import { useData } from "@/lib/data-store";
import { useApp } from "@/lib/store";
import {
  selectTodayHero,
  selectWellnessDue,
  selectTodayItems,
  selectLast24h,
} from "@/lib/selectors";
import { useTimeOfDay, greetingFor } from "@/hooks/useTimeOfDay";
import { useHydration } from "@/hooks/useHydration";
import { longDate, shortDate } from "@/lib/date-utils";

export default function Today() {
  const navigate = useNavigate();
  const hydrated = useHydration();
  const showToast = useApp((s) => s.showToast);
  const openCapture = useApp((s) => s.openCaptureSheet);
  const openWellness = useApp((s) => s.openWellness);

  // Subscribe to slices so this re-renders when data changes
  const child = useData((s) => s.child);
  const medicines = useData((s) => s.medicines);
  const reminders = useData((s) => s.reminders);
  const _firstDismissed = useData((s) => s.firstTimeHeroDismissed); // re-render trigger
  const _wellnessMutedUntil = useData((s) => s.wellnessMutedUntil);
  const _wellnessCheckins = useData((s) => s.wellnessCheckins);
  const _memories = useData((s) => s.memories);

  const incrementMedicineDose = useData((s) => s.incrementMedicineDose);
  const snoozeReminder = useData((s) => s.snoozeReminder);
  const dismissFirstTimeHero = useData((s) => s.dismissFirstTimeHero);

  const tod = useTimeOfDay();
  const isDeepNight = tod === "deep-night";

  // Re-derive heroes & items whenever store updates
  const hero = useMemo(
    () => selectTodayHero(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [child, medicines, reminders, _firstDismissed, _wellnessCheckins],
  );
  const wellnessDue = useMemo(
    () => selectWellnessDue(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [_wellnessCheckins, _wellnessMutedUntil],
  );
  const todayItems = useMemo(
    () => selectTodayItems(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [medicines, reminders],
  );
  const last24h = useMemo(
    () => selectLast24h(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [_memories, _wellnessCheckins, reminders],
  );

  const greeting = greetingFor(tod);
  const status = !child
    ? "Welcome to Saathi."
    : hero.kind === "active_dose"
      ? `${child.name} needs a dose.`
      : hero.kind === "first_time"
        ? `${child.name}'s space is ready.`
        : hero.kind === "quiet_day"
          ? `${child.name} is doing well.`
          : isDeepNight
            ? "We're keeping it short."
            : `${child.name} is doing well.`;

  const [weekExpanded, setWeekExpanded] = useState(false);

  // Hero actions wired to real state
  function handlePrimary() {
    if (hero.kind === "first_time") {
      dismissFirstTimeHero();
      return;
    }
    if (hero.kind === "active_dose") {
      const m = medicines.find((x) => x.active && x.dosesGiven < x.dosesTotal);
      if (m) {
        incrementMedicineDose(m.id);
        showToast(
          `Marked at ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}.`,
          {
            undo: () => {
              useData.getState().updateMedicine(m.id, { dosesGiven: m.dosesGiven });
              showToast("Restored.");
            },
          },
        );
      }
      return;
    }
    if (hero.kind === "vaccine_due" && hero.action?.linkedReminderId) {
      useData.getState().markReminderDone(hero.action.linkedReminderId);
      showToast("Marked given.");
    }
  }

  function handleSecondary() {
    if (hero.action?.linkedReminderId) {
      snoozeReminder(hero.action.linkedReminderId, 30);
      showToast("Snoozed 30 min.");
    } else {
      showToast("Snoozed 30 min.");
    }
  }

  // First boot: show a dim screen until hydration completes
  if (!hydrated) {
    return <Screen><div /></Screen>;
  }

  return (
    <Screen background={isDeepNight ? "cream-warm" : "cream"} withTabBar>
      <main className="flex-1 px-7 pt-3 pb-2">
        {/* Greeting block */}
        <motion.header
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="pt-2 pb-1"
        >
          <p className="text-eyebrow uppercase text-stone-quiet">
            {new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="mt-2 text-headline font-serif text-ink tracking-[-0.012em]">
            {greeting}
          </h1>
          <p className="mt-1 text-body-lg text-ink-soft">{status}</p>
        </motion.header>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6"
        >
          <HeroCard hero={hero} onPrimary={handlePrimary} onSecondary={handleSecondary} />
        </motion.div>

        {/* Quick capture row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 grid grid-cols-2 gap-4"
        >
          <IconTile
            icon={<Camera className="w-5 h-5" />}
            title="Capture"
            caption="Card or report"
            onClick={openCapture}
          />
          <IconTile
            icon={<Mic className="w-5 h-5" />}
            title="Voice"
            caption="A 30s note"
            onClick={openCapture}
          />
        </motion.div>

        {/* Wellness card (when due) */}
        {wellnessDue && (
          <Section>
            <button
              onClick={openWellness}
              className="w-full bg-card-rose rounded-md p-5 text-left shadow-sm shadow-ring-soft"
            >
              <p className="text-eyebrow uppercase text-rose-deep mb-1">A quiet check-in</p>
              <p className="text-body-lg font-serif italic text-ink mt-1">How are you doing?</p>
              <p className="text-caption text-rose-deep/70 mt-1">Tap when you've got 30 seconds.</p>
            </button>
          </Section>
        )}

        {/* Today section — only when there are items */}
        {todayItems.length > 0 && (
          <Section label="Today">
            <Card variant="standard" elevation="sm" className="!p-0">
              {todayItems.map((item, idx) => (
                <div key={item.id}>
                  <button
                    className="flex w-full items-center px-5 py-4 active:bg-sage-mist/60 transition-colors duration-quick"
                    onClick={() => navigate("/aarav/medicines")}
                  >
                    <div className="flex-1 text-left">
                      <div className="text-body font-semibold text-ink-warm">{item.title}</div>
                      <div className="text-caption text-stone-quiet mt-0.5">{item.meta}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-stone-soft" />
                  </button>
                  {idx < todayItems.length - 1 && <Divider />}
                </div>
              ))}
            </Card>
          </Section>
        )}

        {/* Last 24 hours */}
        <Section label="Last 24 hours">
          <div className="px-7">
            <QuietCard>{last24h}</QuietCard>
          </div>
        </Section>

        {/* This week — derived from upcoming reminders */}
        <Section>
          <button
            className="flex items-center w-full px-7"
            onClick={() => setWeekExpanded((s) => !s)}
          >
            <span className="text-eyebrow uppercase text-stone-quiet">This week</span>
            <ChevronDown
              className={`ml-auto w-4 h-4 text-stone-soft transition-transform duration-quick ${
                weekExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
          {weekExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="px-7 mt-3"
            >
              <UpcomingThisWeek />
            </motion.div>
          )}
        </Section>

        <div className="h-24" />
      </main>

      <FAB />
      <TabBar />
    </Screen>
  );
}

function UpcomingThisWeek() {
  const reminders = useData((s) => s.reminders);
  const sevenDays = 7 * 86_400_000;
  const upcoming = reminders
    .filter((r) => r.status === "pending")
    .filter((r) => +new Date(r.dueAt) - Date.now() < sevenDays && +new Date(r.dueAt) > Date.now())
    .sort((a, b) => +new Date(a.dueAt) - +new Date(b.dueAt))
    .slice(0, 5);

  if (upcoming.length === 0) {
    return (
      <Card>
        <p className="text-body text-ink-soft leading-relaxed">
          No events this week. Time to rest.
        </p>
      </Card>
    );
  }

  return (
    <Card className="!p-0">
      {upcoming.map((r, i) => (
        <div key={r.id}>
          <div className="px-5 py-4">
            <div className="text-body font-semibold text-ink-warm">{r.title}</div>
            <div className="text-caption text-stone-quiet mt-0.5">
              {longDate(r.dueAt)} · {shortDate(r.dueAt)}
            </div>
          </div>
          {i < upcoming.length - 1 && <Divider />}
        </div>
      ))}
    </Card>
  );
}
