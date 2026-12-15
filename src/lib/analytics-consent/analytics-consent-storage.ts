/**
 * Where a visitor's analytics choice is kept: one entry in the browser's
 * localStorage, on this site only. It is never sent to a server.
 *
 * Analytics stays off until the visitor turns it on (opt-in), as the draft
 * privacy policy and Quebec's privacy law (tracking off by default) expect.
 */

export type AnalyticsConsentChoice = "granted" | "denied";

export interface StoredAnalyticsConsent {
  /** Bumped when the banner's wording or what analytics does changes, so visitors are asked again. */
  version: number;
  choice: AnalyticsConsentChoice;
  /** When the visitor chose (Unix epoch ms). */
  decided_at: number;
}

/** Ask everyone again when this changes (e.g. a new analytics tool). */
export const ANALYTICS_CONSENT_VERSION: number = 1;

/** A choice is remembered for this many days, then the visitor is asked again. */
export const ANALYTICS_CONSENT_MAX_AGE_DAYS: number = 365;

export const ANALYTICS_CONSENT_STORAGE_KEY: string =
  "schemavaults.analytics-consent";

const DAY_MS: number = 24 * 60 * 60 * 1000;

/**
 * Parses a stored entry. Returns null (ask again) when it is missing,
 * malformed, from an older banner version, or older than the max age.
 */
export function parseStoredAnalyticsConsent(
  raw: string | null,
  now_ms: number = Date.now(),
): StoredAnalyticsConsent | null {
  if (typeof raw !== "string" || raw.length === 0) return null;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null) return null;
  const { version, choice, decided_at } = value as Record<string, unknown>;
  if (version !== ANALYTICS_CONSENT_VERSION) return null;
  if (choice !== "granted" && choice !== "denied") return null;
  if (typeof decided_at !== "number" || !Number.isFinite(decided_at)) {
    return null;
  }
  if (decided_at > now_ms) return null;
  if (now_ms - decided_at > ANALYTICS_CONSENT_MAX_AGE_DAYS * DAY_MS) {
    return null;
  }
  return { version, choice, decided_at };
}

export function serializeAnalyticsConsent(
  choice: AnalyticsConsentChoice,
  now_ms: number = Date.now(),
): string {
  const entry: StoredAnalyticsConsent = {
    version: ANALYTICS_CONSENT_VERSION,
    choice,
    decided_at: now_ms,
  };
  return JSON.stringify(entry);
}

/** Reads the visitor's choice; null when they have not chosen (or storage is blocked). */
export function readAnalyticsConsent(): StoredAnalyticsConsent | null {
  try {
    return parseStoredAnalyticsConsent(
      window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY),
    );
  } catch {
    return null;
  }
}

/** Saves the visitor's choice. Returns false when storage is blocked (the choice then lasts for this page view only). */
export function writeAnalyticsConsent(choice: AnalyticsConsentChoice): boolean {
  try {
    window.localStorage.setItem(
      ANALYTICS_CONSENT_STORAGE_KEY,
      serializeAnalyticsConsent(choice),
    );
    return true;
  } catch {
    return false;
  }
}

/**
 * True when the browser sends the Global Privacy Control signal. A visitor
 * with GPC on is treated as having declined analytics and is not shown the
 * banner; they can still turn analytics on from "Cookie settings".
 */
export function isGlobalPrivacyControlEnabled(): boolean {
  try {
    return (
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl === true
    );
  } catch {
    return false;
  }
}
