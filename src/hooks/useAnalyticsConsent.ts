"use client";

import { useContext } from "react";
import AnalyticsConsentContext, {
  type AnalyticsConsentContextType,
} from "@/contexts/AnalyticsConsentContext";

/** The analytics consent state, or null when the site runs no analytics. */
export default function useAnalyticsConsent(): AnalyticsConsentContextType | null {
  return useContext(AnalyticsConsentContext);
}
