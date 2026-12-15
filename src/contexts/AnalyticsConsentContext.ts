"use client";

import { createContext } from "react";
import type { AnalyticsConsentChoice } from "@/lib/analytics-consent";

export interface AnalyticsConsentContextType {
  /** The visitor's choice; null until they choose (analytics is off meanwhile). */
  choice: AnalyticsConsentChoice | null;
  /** Shows the banner again so the visitor can change their choice. */
  openSettings: () => void;
}

/** Null when the site runs no analytics (no measurement id), so there is nothing to consent to. */
export const AnalyticsConsentContext =
  createContext<AnalyticsConsentContextType | null>(null);

export default AnalyticsConsentContext;
