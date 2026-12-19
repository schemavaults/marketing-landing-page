"use client";

import { useMemo } from "react";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";

export interface PrimaryCallToAction {
  /** Where the page's main call-to-action sends a visitor. */
  href: string;
  /** Button copy for the main call-to-action. */
  label: string;
  /** Shorter copy, for tight spots such as the site header. */
  shortLabel: string;
  /**
   * True while the product is invite-only: the main action collects an email
   * address instead of opening a sign-up form the visitor cannot complete.
   */
  waitlist: boolean;
}

/**
 * The page's single primary action, so every section asks for the same next
 * step.
 *
 * During the private beta, sending visitors to a registration page that needs
 * an invite code is a dead end, so the primary action becomes "join the
 * waitlist" everywhere: header, hero and pricing cards included.
 */
export default function usePrimaryCallToAction(): PrimaryCallToAction {
  const privateBeta: boolean = usePrivateBeta();
  const registerHref: string = useRegisterPageHref();

  return useMemo((): PrimaryCallToAction => {
    if (privateBeta) {
      return {
        href: `#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`,
        label: "Join the launch waitlist",
        shortLabel: "Join waitlist",
        waitlist: true,
      };
    }
    return {
      href: registerHref,
      label: "Get started free",
      shortLabel: "Get started",
      waitlist: false,
    };
  }, [privateBeta, registerHref]);
}
