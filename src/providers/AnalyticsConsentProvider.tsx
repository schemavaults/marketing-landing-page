"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
  type ReactElement,
} from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import AnalyticsConsentContext, {
  type AnalyticsConsentContextType,
} from "@/contexts/AnalyticsConsentContext";
import AnalyticsConsentBanner from "@/components/AnalyticsConsentBanner";
import {
  clearGoogleAnalyticsCookies,
  isGlobalPrivacyControlEnabled,
  readAnalyticsConsent,
  writeAnalyticsConsent,
  type AnalyticsConsentChoice,
} from "@/lib/analytics-consent";

export interface AnalyticsConsentProviderProps extends PropsWithChildren {
  /** GA4 measurement id. Without one the site runs no analytics, so no banner is shown. */
  measurementId?: string;
  /** Link to the cookie policy, once it is published. */
  cookiePolicyHref?: string;
}

/**
 * Loads Google Analytics only after the visitor allows it.
 *
 * - First visit: analytics is off and the banner asks. Nothing from Google
 *   loads and no analytics cookie is set before the visitor clicks
 *   "Allow analytics".
 * - The choice is remembered in localStorage for a year
 *   (ANALYTICS_CONSENT_MAX_AGE_DAYS), then the visitor is asked again.
 * - A browser that sends Global Privacy Control is treated as having
 *   declined, and sees no banner.
 * - "Cookie settings" in the footer reopens the banner. Withdrawing consent
 *   deletes the Google Analytics cookies and reloads the page, which is the
 *   only way to unload Google's script once it has run.
 */
export function AnalyticsConsentProvider({
  measurementId,
  cookiePolicyHref,
  children,
}: AnalyticsConsentProviderProps): ReactElement {
  const gaId: string = measurementId?.trim() ?? "";
  const enabled: boolean = gaId.length > 0;

  // Read only after mount: the server can't see the visitor's choice, and
  // rendering the same markup on both sides avoids a hydration mismatch.
  const [loaded, setLoaded] = useState<boolean>(false);
  const [choice, setChoice] = useState<AnalyticsConsentChoice | null>(null);
  const [bannerOpen, setBannerOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!enabled) return;
    const stored = readAnalyticsConsent();
    if (stored) {
      setChoice(stored.choice);
    } else if (isGlobalPrivacyControlEnabled()) {
      setChoice("denied");
    } else {
      setBannerOpen(true);
    }
    setLoaded(true);
  }, [enabled]);

  const decide = useCallback(
    (next: AnalyticsConsentChoice): void => {
      const wasGranted: boolean = choice === "granted";
      writeAnalyticsConsent(next);
      setChoice(next);
      setBannerOpen(false);
      if (next === "denied" && wasGranted) {
        clearGoogleAnalyticsCookies();
        window.location.reload();
      }
    },
    [choice],
  );

  const openSettings = useCallback((): void => setBannerOpen(true), []);

  const value: AnalyticsConsentContextType | null = useMemo(
    () => (enabled ? { choice, openSettings } : null),
    [enabled, choice, openSettings],
  );

  return (
    <AnalyticsConsentContext.Provider value={value}>
      {children}
      {enabled && loaded && choice === "granted" ? (
        <GoogleAnalytics gaId={gaId} />
      ) : null}
      {enabled && loaded && bannerOpen ? (
        <AnalyticsConsentBanner
          onAccept={() => decide("granted")}
          onDecline={() => decide("denied")}
          cookiePolicyHref={cookiePolicyHref}
        />
      ) : null}
    </AnalyticsConsentContext.Provider>
  );
}

export default AnalyticsConsentProvider;
