import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Screen } from "@/components/primitives/Screen";
import { Header } from "@/components/nav/Header";
import { TextField } from "@/components/inputs/TextField";
import { Button } from "@/components/actions/Button";
import { useApp } from "@/lib/store";
import { useData } from "@/lib/data-store";
import { validateContact } from "@/lib/validators";

export default function CoParentInvite() {
  const navigate = useNavigate();
  const showToast = useApp((s) => s.showToast);
  const inviteCaregiver = useData((s) => s.inviteCaregiver);
  const [contact, setContact] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  function send() {
    const err = validateContact(contact);
    if (err) { setError(err); return; }
    setError(null);
    setSending(true);

    setTimeout(() => {
      inviteCaregiver({ contact: contact.trim(), role: "father" });
      setSending(false);
      showToast("Invite sent. They'll get a link by SMS.");
      setTimeout(() => navigate("/onboarding/memory"), 600);
    }, 700);
  }

  return (
    <Screen>
      <Header variant="stepped" step={2} totalSteps={3} />
      <div className="flex-1 flex flex-col px-7 pt-2">
        <p className="text-eyebrow uppercase text-stone-quiet mb-2">Step 3 of 3</p>
        <h1 className="text-headline font-serif text-ink tracking-[-0.012em] max-w-[22ch]">
          Want your partner to see this too?
        </h1>
        <p className="mt-5 text-body-lg text-ink-soft leading-relaxed">
          They'll know what's coming up — vaccines, medicines, appointments — without you having to brief them.
        </p>

        <div className="mt-9">
          <TextField
            label="Phone or email"
            placeholder="+91 98XXX XXXXX"
            value={contact}
            onChange={(e) => { setContact(e.target.value); if (error) setError(null); }}
            type="text"
            error={error ?? undefined}
          />
        </div>

        <div className="flex-1" />

        <div className="pb-9 space-y-3">
          <Button fullWidth disabled={!contact.trim()} loading={sending} loadingLabel="Sending..." onClick={send}>
            Send invite
          </Button>
          <Button variant="tertiary" fullWidth onClick={() => navigate("/onboarding/memory")}>
            Skip for now
          </Button>
        </div>
      </div>
    </Screen>
  );
}
