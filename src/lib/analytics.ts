"use client";

/**
 * Minimal, dependency-free analytics shim.
 *
 * The landing page is rendered inside a Next.js app that *may* have Google
 * Analytics mounted (see `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID`). Without
 * explicit events there is no way to tell which part of the page actually
 * drives sign-ups, so every conversion-relevant interaction reports here.
 *
 * When no analytics provider is present this is a no-op, so the component
 * stays safe to render in any host app (including SSR and tests).
 */

export type MarketingAnalyticsEvent =
  /** A visitor clicked a call-to-action button or link. */
  | "cta_click"
  /** A visitor submitted the waitlist / mailing list form. */
  | "waitlist_submit"
  /** The waitlist submission was accepted by the mail server. */
  | "waitlist_success"
  /** The waitlist submission failed. */
  | "waitlist_error";

export interface MarketingAnalyticsEventParams {
  /** Which section of the page the interaction happened in, e.g. "hero". */
  location?: string;
  /** Human-readable label for the thing interacted with, e.g. "pricing:Teams". */
  label?: string;
  /** Where the interaction sends the visitor, when applicable. */
  destination?: string;
}

interface WindowWithGtag {
  gtag?: (
    command: "event",
    eventName: string,
    eventParams?: Record<string, unknown>,
  ) => void;
}

/**
 * Report a marketing event to whichever analytics provider is mounted.
 * Never throws: analytics must not be able to break the landing page.
 */
export function trackEvent(
  event: MarketingAnalyticsEvent,
  params: MarketingAnalyticsEventParams = {},
): void {
  try {
    if (typeof window === "undefined") {
      return;
    }
    const { gtag } = window as unknown as WindowWithGtag;
    if (typeof gtag !== "function") {
      return;
    }
    gtag("event", event, { ...params });
  } catch {
    /** Analytics is best-effort; swallow all failures. */
  }
}

export default trackEvent;
