import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "@/lib/data-store";

/** Used by Splash: route to /today if onboarded, else /welcome. */
export function useSplashRoute(delayMs = 1400) {
  const navigate = useNavigate();
  const onboarded = useData((s) => s.onboardingComplete);
  useEffect(() => {
    const t = setTimeout(() => navigate(onboarded ? "/today" : "/welcome"), delayMs);
    return () => clearTimeout(t);
  }, [navigate, onboarded, delayMs]);
}
