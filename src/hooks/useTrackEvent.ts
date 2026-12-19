"use client";

import { useCallback, useContext } from "react";
import AnalyticsConsentContext, {
  type AnalyticsConsentContextType,
} from "@/contexts/AnalyticsConsentContext";

/** The conversion steps worth measuring on the landing page. */
export type MarketingEventName =
  | "cta_click"
  | "waitlist_submit"
  | "waitlist_joined"
  | "waitlist_failed";

export type MarketingEventParams = Readonly<
  Record<string, string | number | boolean | undefined>
>;

export type TrackEvent = (
  name: MarketingEventName,
  params?: MarketingEventParams,
) => void;

type GtagWindow = {
  gtag?: (
    command: "event",
    name: string,
    params?: Record<string, unknown>,
  ) => void;
};

/**
 * Records a conversion event with Google Analytics, but only once the visitor
 * has allowed analytics.
 *
 * Without consent, without a measurement id, or outside the browser this is a
 * no-op, so the landing page can be rendered anywhere without sending
 * anything to Google.
 */
export default function useTrackEvent(): TrackEvent {
  const consent: AnalyticsConsentContextType | null = useContext(
    AnalyticsConsentContext,
  );
  const granted: boolean = consent?.choice === "granted";

  return useCallback(
    (name: MarketingEventName, params?: MarketingEventParams): void => {
      if (!granted || typeof window === "undefined") return;
      const gtag = (window as unknown as GtagWindow).gtag;
      if (typeof gtag !== "function") return;
      try {
        gtag("event", name, params ? { ...params } : undefined);
      } catch {
        /** Analytics must never break the page. */
      }
    },
    [granted],
  );
}
