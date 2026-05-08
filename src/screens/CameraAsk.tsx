import { useNavigate } from "react-router-dom";
import { Screen } from "@/components/primitives/Screen";
import { Header } from "@/components/nav/Header";
import { Button } from "@/components/actions/Button";
import { Camera } from "@/components/icons";
import { IllCamera } from "@/components/illustrations";

export default function CameraAsk() {
  const navigate = useNavigate();
  return (
    <Screen>
      <Header variant="stepped" step={1} totalSteps={3} />
      <div className="flex-1 flex flex-col px-7 pt-2">
        <p className="text-eyebrow uppercase text-stone-quiet mb-2">Step 2 of 3</p>
        <h1 className="text-headline font-serif text-ink tracking-[-0.012em] max-w-[20ch]">
          Got a vaccine card or recent prescription?
        </h1>
        <p className="mt-5 text-body-lg text-ink-soft leading-relaxed">
          Snap one — we'll pull out everything important and set up reminders.
        </p>

        <div className="mt-10 flex justify-center">
          <IllCamera className="w-[220px] h-[220px]" />
        </div>

        <p className="mt-6 text-caption text-stone-quiet text-center">Takes 10 seconds.</p>

        <div className="flex-1" />

        <div className="pb-9 space-y-3">
          <Button fullWidth onClick={() => navigate("/onboarding/extract")}>
            <Camera className="w-5 h-5" />
            Take a photo
          </Button>
          <Button variant="secondary" size="md" fullWidth onClick={() => navigate("/onboarding/extract")}>
            Upload from gallery
          </Button>
          <Button variant="tertiary" fullWidth onClick={() => navigate("/onboarding/coparent")}>
            I'll add this later
          </Button>
        </div>
      </div>
    </Screen>
  );
}
