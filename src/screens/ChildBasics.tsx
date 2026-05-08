import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Screen } from "@/components/primitives/Screen";
import { Header } from "@/components/nav/Header";
import { TextField } from "@/components/inputs/TextField";
import { DatePicker } from "@/components/inputs/DatePicker";
import { Button } from "@/components/actions/Button";
import { useData } from "@/lib/data-store";
import { validateName, validateDob } from "@/lib/validators";

export default function ChildBasics() {
  const navigate = useNavigate();
  const setChild = useData((s) => s.setChild);
  const existing = useData((s) => s.child);

  const [name, setName] = useState(existing?.name ?? "");
  const [dob, setDob] = useState(existing?.dob ?? "");
  const [nameError, setNameError] = useState<string | null>(null);
  const [dobError, setDobError] = useState<string | null>(null);

  function next() {
    const ne = validateName(name);
    const de = validateDob(dob);
    setNameError(ne);
    setDobError(de);
    if (ne || de) return;

    // Saves child AND auto-generates IAP schedule + reminders.
    setChild({ name: name.trim(), dob, allergies: existing?.allergies ?? [] });
    navigate("/onboarding/camera");
  }

  return (
    <Screen>
      <Header variant="stepped" step={0} totalSteps={3} />
      <div className="flex-1 flex flex-col px-7 pt-2">
        <p className="text-eyebrow uppercase text-stone-quiet mb-2">Step 1 of 3</p>
        <h1 className="text-headline font-serif text-ink tracking-[-0.012em]">
          Tell us about your child.
        </h1>

        <div className="mt-9 space-y-6">
          <TextField
            label="First name"
            autoFocus
            placeholder="Aarav"
            value={name}
            onChange={(e) => { setName(e.target.value); if (nameError) setNameError(null); }}
            error={nameError ?? undefined}
          />
          <DatePicker
            label="Date of birth"
            value={dob}
            onChange={(e) => { setDob(e.target.value); if (dobError) setDobError(null); }}
            max={new Date().toISOString().split("T")[0]}
            error={dobError ?? undefined}
          />

          <div>
            <span className="block text-label uppercase text-stone-quiet mb-2">Add a photo</span>
            <button
              type="button"
              className="h-16 w-full rounded-md flex items-center gap-3 px-5 bg-warm-white-elevated/60 text-stone-quiet shadow-ring-soft transition-colors duration-quick active:bg-sage-mist"
            >
              <div className="w-9 h-9 rounded-sm bg-sage-mist text-sage-deep flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </div>
              <span className="text-body">Optional</span>
            </button>
          </div>
        </div>

        <div className="flex-1" />

        <div className="pb-9">
          <Button fullWidth onClick={next}>Continue</Button>
        </div>
      </div>
    </Screen>
  );
}
