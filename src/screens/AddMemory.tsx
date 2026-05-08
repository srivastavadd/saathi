import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Screen } from "@/components/primitives/Screen";
import { Header } from "@/components/nav/Header";
import { Button } from "@/components/actions/Button";
import { Toggle } from "@/components/inputs/Toggle";
import { TextField } from "@/components/inputs/TextField";
import { useApp } from "@/lib/store";
import { useData } from "@/lib/data-store";
import type { MemoryType } from "@/data/types";

export default function AddMemory() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const type = (searchParams.get("type") ?? "photo") as MemoryType;
  const showToast = useApp((s) => s.showToast);
  const showMilestone = useApp((s) => s.showMilestone);
  const addMemory = useData((s) => s.addMemory);

  const [caption, setCaption] = useState("");
  const [milestone, setMilestone] = useState(false);
  const [recording, setRecording] = useState(true);
  const [duration, setDuration] = useState(0);
  const [titleError, setTitleError] = useState<string | null>(null);

  useEffect(() => {
    if (type !== "voice" || !recording) return;
    const id = setInterval(() => setDuration((d) => Math.min(d + 1, 30)), 1000);
    return () => clearInterval(id);
  }, [type, recording]);

  function save() {
    // Voice memos need either a caption or duration > 0
    if (type === "voice" && duration === 0) {
      setTitleError("Record at least 1 second.");
      return;
    }
    if (type !== "voice" && !caption.trim()) {
      setTitleError("Add a caption — even a few words.");
      return;
    }
    setTitleError(null);

    const fallbackTitle =
      type === "voice"
        ? "Voice note"
        : type === "note"
          ? "Note"
          : "Memory";
    const useCaption = caption.trim();
    const title =
      milestone && useCaption ? useCaption.slice(0, 30) : useCaption || fallbackTitle;

    addMemory({
      type,
      title,
      caption: useCaption || undefined,
      date: new Date().toISOString().slice(0, 10),
      isMilestone: milestone,
      durationSec: type === "voice" ? duration : undefined,
    });

    showToast("Saved to memories.");
    if (milestone) {
      setTimeout(() => showMilestone(title), 300);
      setTimeout(() => navigate("/memories"), 2900);
    } else {
      setTimeout(() => navigate("/memories"), 700);
    }
  }

  return (
    <Screen background="rose">
      <Header variant="modal" onBack={() => navigate(-1)} />
      <main className="flex-1 px-7 pt-2 pb-9 flex flex-col">
        {type === "voice" ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <Waveform active={recording} />
            <p className="mt-9 text-display font-serif text-ink tabular-nums tracking-tight">
              {String(Math.floor(duration / 60)).padStart(1, "0")}:
              {String(duration % 60).padStart(2, "0")}
              <span className="text-headline text-stone-quiet"> / 0:30</span>
            </p>
            <button
              onClick={() => setRecording(false)}
              className="mt-9 w-full bg-warm-white-elevated rounded-md p-5 shadow-sm shadow-ring-soft active:bg-sage-mist"
            >
              <div className="flex items-center justify-center gap-2 text-body font-medium text-care-red">
                <span className="w-2 h-2 rounded-full bg-care-red" />
                {recording ? "Recording — tap to stop" : "Stopped"}
              </div>
            </button>
            <p className="mt-5 text-caption text-stone-quiet text-center font-serif italic">
              Saving will pause if you step away.
            </p>

            {!recording && (
              <div className="mt-7 w-full">
                <TextField
                  label="Caption (optional)"
                  placeholder="A few words…"
                  value={caption}
                  onChange={(e) => { setCaption(e.target.value); if (titleError) setTitleError(null); }}
                  error={titleError ?? undefined}
                />
                <div className="mt-7">
                  <Toggle checked={milestone} onChange={setMilestone} label="Save as a milestone" />
                </div>
                <div className="mt-7">
                  <Button fullWidth onClick={save}>Save</Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <p className="text-eyebrow uppercase text-rose-deep mb-2">A memory</p>
            <h1 className="text-headline font-serif text-ink tracking-[-0.012em] mb-6">
              Save this moment
            </h1>
            <div className="aspect-[4/5] w-full rounded-xl bg-rose-mist shadow-sm shadow-ring-soft flex items-center justify-center text-rose-deep/40">
              <span className="text-caption italic">photo placeholder</span>
            </div>
            <div className="mt-7">
              <span className="block text-label uppercase text-stone-quiet mb-2">When</span>
              <button className="text-body-lg text-sage-deep font-medium">Just now ▾</button>
            </div>
            <div className="mt-7">
              <TextField
                label={type === "note" ? "What happened?" : "Caption"}
                placeholder="A few words…"
                value={caption}
                onChange={(e) => { setCaption(e.target.value); if (titleError) setTitleError(null); }}
                error={titleError ?? undefined}
              />
            </div>
            <div className="mt-7">
              <Toggle checked={milestone} onChange={setMilestone} label="Save as a milestone" />
            </div>
            <div className="flex-1" />
            <Button fullWidth onClick={save}>Save</Button>
          </>
        )}
      </main>
    </Screen>
  );
}

function Waveform({ active }: { active: boolean }) {
  const bars = Array.from({ length: 32 });
  return (
    <div className="flex items-end gap-1 h-36">
      {bars.map((_, i) => {
        const height = active ? 8 + (Math.sin(i * 0.5 + Date.now() / 200) + 1) * 32 : 8;
        return (
          <div
            key={i}
            style={{ height: `${height}px` }}
            className="w-1 bg-sage rounded transition-[height] duration-200"
          />
        );
      })}
    </div>
  );
}
