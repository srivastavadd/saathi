import { useApp } from "@/lib/store";
import { BottomSheet } from "@/components/overlays/BottomSheet";
import { IconTile } from "@/components/nav/IconTile";
import { Camera, Mic, Heart, Pencil, QuestionMark } from "@/components/icons";
import { useNavigate } from "react-router-dom";

export function CaptureSheet() {
  const open = useApp((s) => s.captureSheetOpen);
  const close = useApp((s) => s.closeCaptureSheet);
  const navigate = useNavigate();

  function go(path: string) {
    close();
    setTimeout(() => navigate(path), 220);
  }

  return (
    <BottomSheet open={open} onClose={close}>
      <p className="text-eyebrow uppercase text-stone-quiet mb-2">A quick capture</p>
      <h2 className="text-headline font-serif text-ink tracking-[-0.012em] mb-6">
        What's this about?
      </h2>

      <button
        onClick={() => go("/add/document")}
        className="group w-full bg-warm-white-elevated rounded-lg p-6 text-left shadow-sm shadow-ring-soft transition-all duration-quick active:bg-sage-mist active:scale-[0.99]"
      >
        <div className="w-11 h-11 rounded-sm bg-sage-mist text-sage-deep flex items-center justify-center mb-3">
          <Camera className="w-6 h-6" />
        </div>
        <div className="text-title font-semibold text-ink-warm">Photo / Document</div>
        <div className="text-caption text-stone-quiet mt-1">
          Card, prescription, report, school form
        </div>
      </button>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <IconTile icon={<Mic className="w-5 h-5" />} title="Voice note" caption="up to 30s"
          onClick={() => go("/add/memory?type=voice")} />
        <IconTile icon={<Heart className="w-5 h-5" />} title="Memory" caption="moment"
          onClick={() => go("/add/memory?type=photo")} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <IconTile icon={<Pencil className="w-5 h-5" />} title="Type a note"
          onClick={() => go("/add/memory?type=note")} />
        <IconTile icon={<QuestionMark className="w-5 h-5" />} title="Ask a question"
          onClick={() => go("/ask")} />
      </div>

      <p className="mt-7 text-caption text-stone-quiet text-center">Swipe down to close</p>
    </BottomSheet>
  );
}
