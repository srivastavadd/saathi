import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Screen } from "@/components/primitives/Screen";
import { Header } from "@/components/nav/Header";
import { TextField } from "@/components/inputs/TextField";
import { Button } from "@/components/actions/Button";
import { validatePhone } from "@/lib/validators";
import { useData } from "@/lib/data-store";

export default function SignIn() {
  const navigate = useNavigate();
  const onboardingComplete = useData((s) => s.onboardingComplete);
  const [phase, setPhase] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  function sendOtp() {
    const err = validatePhone(phone);
    if (err) { setPhoneError(err); return; }
    setPhoneError(null);
    setSending(true);
    setTimeout(() => { setSending(false); setPhase("otp"); }, 700);
  }

  function verify() {
    if (otp.length !== 6) return;
    // If user has prior data, send them home; else into onboarding
    navigate(onboardingComplete ? "/today" : "/onboarding/child", { replace: true });
  }

  return (
    <Screen>
      <Header />
      <div className="flex-1 flex flex-col px-7 pt-2">
        <p className="text-eyebrow uppercase text-stone-quiet mb-2">Welcome back</p>
        <h1 className="text-headline font-serif text-ink tracking-[-0.012em]">
          {phase === "phone" ? "Sign in" : "We sent a code."}
        </h1>

        {phase === "phone" ? (
          <div className="mt-9">
            <TextField
              label="Phone number"
              type="tel"
              autoFocus
              placeholder="+91 98XXX XXXXX"
              value={phone}
              onChange={(e) => { setPhone(e.target.value); if (phoneError) setPhoneError(null); }}
              autoComplete="tel"
              error={phoneError ?? undefined}
            />
          </div>
        ) : (
          <div className="mt-9">
            <TextField
              label="6-digit code"
              type="tel"
              autoFocus
              inputMode="numeric"
              maxLength={6}
              autoComplete="one-time-code"
              placeholder="••••••"
              value={otp}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 6);
                setOtp(v);
                if (v.length === 6) setTimeout(verify, 120);
              }}
              helper={`Sent to ${phone}`}
            />
          </div>
        )}

        <div className="flex-1" />

        <div className="pb-9 space-y-3">
          {phase === "phone" ? (
            <>
              <Button fullWidth disabled={!phone.trim()} loading={sending} loadingLabel="Sending..." onClick={sendOtp}>
                Send OTP
              </Button>
              <Button variant="tertiary" fullWidth>Use email instead</Button>
            </>
          ) : (
            <>
              <Button fullWidth disabled={otp.length < 6} onClick={verify}>Verify</Button>
              <Button variant="tertiary" fullWidth onClick={() => setPhase("phone")}>
                Change number
              </Button>
            </>
          )}
        </div>
      </div>
    </Screen>
  );
}
