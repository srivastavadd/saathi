import { Routes, Route, Navigate } from "react-router-dom";

// Onboarding
import Splash from "@/screens/Splash";
import SignIn from "@/screens/SignIn";
import Welcome from "@/screens/Welcome";
import ChildBasics from "@/screens/ChildBasics";
import CameraAsk from "@/screens/CameraAsk";
import ExtractionReveal from "@/screens/ExtractionReveal";
import CoParentInvite from "@/screens/CoParentInvite";
import MemoryPermission from "@/screens/MemoryPermission";

// Core tabs
import Today from "@/screens/Today";
import ChildProfile from "@/screens/ChildProfile";
import VaccinesList from "@/screens/VaccinesList";
import Ask from "@/screens/Ask";
import Memories from "@/screens/Memories";
import Settings from "@/screens/Settings";

// Sub-flows
import AddMemory from "@/screens/AddMemory";
import DocumentDetail from "@/screens/DocumentDetail";

// Globally mounted overlays
import { CaptureSheet } from "@/screens/overlays/CaptureSheet";
import { WellnessSheet } from "@/screens/overlays/WellnessSheet";
import { ToastHost } from "@/components/overlays/Toast";
import { MilestoneOverlay } from "@/components/overlays/MilestoneOverlay";

export default function App() {
  return (
    <div className="min-h-dvh">
      {/* Mobile-first centered viewport — looks like a real phone on desktop */}
      <div className="mx-auto max-w-[440px] min-h-dvh relative overflow-hidden bg-page-warm">
        <Routes>
          {/* Pre-auth & onboarding */}
          <Route path="/" element={<Splash />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/onboarding/child" element={<ChildBasics />} />
          <Route path="/onboarding/camera" element={<CameraAsk />} />
          <Route path="/onboarding/extract" element={<ExtractionReveal />} />
          <Route path="/onboarding/coparent" element={<CoParentInvite />} />
          <Route path="/onboarding/memory" element={<MemoryPermission />} />

          {/* Core tabs */}
          <Route path="/today" element={<Today />} />
          <Route path="/aarav" element={<ChildProfile />} />
          <Route path="/aarav/vaccines" element={<VaccinesList />} />
          <Route path="/aarav/medicines" element={<VaccinesList />} />
          <Route path="/aarav/documents" element={<VaccinesList />} />
          <Route path="/aarav/growth" element={<VaccinesList />} />
          <Route path="/aarav/allergies" element={<VaccinesList />} />
          <Route path="/ask" element={<Ask />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/settings" element={<Settings />} />

          {/* Sub-flows */}
          <Route path="/add/memory" element={<AddMemory />} />
          <Route path="/add/document" element={<DocumentDetail />} />
          <Route path="/document/:id" element={<DocumentDetail />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Global overlays */}
        <CaptureSheet />
        <WellnessSheet />
        <ToastHost />
        <MilestoneOverlay />
      </div>
    </div>
  );
}
