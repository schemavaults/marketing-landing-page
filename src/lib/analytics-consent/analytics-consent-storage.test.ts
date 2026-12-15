import { describe, expect, test } from "bun:test";
import {
  ANALYTICS_CONSENT_MAX_AGE_DAYS,
  ANALYTICS_CONSENT_VERSION,
  parseStoredAnalyticsConsent,
  serializeAnalyticsConsent,
} from "./analytics-consent-storage";
import {
  cookieDomainCandidates,
  isGoogleAnalyticsCookieName,
} from "./clear-google-analytics-cookies";

const NOW = 1_800_000_000_000;
const DAY = 24 * 60 * 60 * 1000;

describe("parseStoredAnalyticsConsent", () => {
  test("round-trips a fresh choice", () => {
    for (const choice of ["granted", "denied"] as const) {
      expect(parseStoredAnalyticsConsent(serializeAnalyticsConsent(choice, NOW), NOW)).toEqual({
        version: ANALYTICS_CONSENT_VERSION,
        choice,
        decided_at: NOW,
      });
    }
  });

  test("asks again when nothing, or something unreadable, is stored", () => {
    expect(parseStoredAnalyticsConsent(null, NOW)).toBeNull();
    expect(parseStoredAnalyticsConsent("", NOW)).toBeNull();
    expect(parseStoredAnalyticsConsent("not json", NOW)).toBeNull();
    expect(parseStoredAnalyticsConsent("null", NOW)).toBeNull();
    expect(parseStoredAnalyticsConsent(JSON.stringify({ version: ANALYTICS_CONSENT_VERSION, choice: "yes", decided_at: NOW }), NOW)).toBeNull();
    expect(parseStoredAnalyticsConsent(JSON.stringify({ version: ANALYTICS_CONSENT_VERSION, choice: "granted" }), NOW)).toBeNull();
  });

  test("asks again after a banner version change", () => {
    const old = JSON.stringify({ version: ANALYTICS_CONSENT_VERSION - 1, choice: "granted", decided_at: NOW });
    expect(parseStoredAnalyticsConsent(old, NOW)).toBeNull();
  });

  test("asks again once the choice is older than the max age, or dated in the future", () => {
    const edge = serializeAnalyticsConsent("granted", NOW - ANALYTICS_CONSENT_MAX_AGE_DAYS * DAY);
    expect(parseStoredAnalyticsConsent(edge, NOW)?.choice).toBe("granted");
    const expired = serializeAnalyticsConsent("granted", NOW - ANALYTICS_CONSENT_MAX_AGE_DAYS * DAY - 1);
    expect(parseStoredAnalyticsConsent(expired, NOW)).toBeNull();
    expect(parseStoredAnalyticsConsent(serializeAnalyticsConsent("granted", NOW + DAY), NOW)).toBeNull();
  });
});

describe("Google Analytics cookies", () => {
  test("recognizes GA cookie names only", () => {
    for (const name of ["_ga", "_ga_ABC123", "_gid", "_gat", "_gat_UA-1"]) {
      expect(isGoogleAnalyticsCookieName(name)).toBe(true);
    }
    for (const name of ["ga", "_gab", "session", "__Host-auth"]) {
      expect(isGoogleAnalyticsCookieName(name)).toBe(false);
    }
  });

  test("lists the host and its parent domains", () => {
    expect(cookieDomainCandidates("www.schemavaults.com")).toEqual(["www.schemavaults.com", "schemavaults.com"]);
    expect(cookieDomainCandidates("schemavaults.com")).toEqual(["schemavaults.com"]);
    expect(cookieDomainCandidates("localhost")).toEqual(["localhost"]);
  });
});
