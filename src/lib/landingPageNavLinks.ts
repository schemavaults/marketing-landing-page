import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";

export interface LandingPageNavLink {
  label: string;
  href: string;
}

/**
 * Single source of truth for the in-page navigation, so the desktop header,
 * the mobile dropdown and the footer can never drift apart. Previously the
 * mobile dropdown offered only Login/Register, which meant a phone visitor
 * had no way to jump to pricing without scrolling the whole page.
 */
export const landingPageNavLinks: readonly LandingPageNavLink[] = [
  {
    label: "How It Works",
    href: `#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`,
  },
  {
    label: "Features",
    href: `#${MarketingLandingPageSectionIds.FEATURES_SECTION}`,
  },
  {
    label: "For Developers",
    href: `#${MarketingLandingPageSectionIds.CODE_SHOWCASE_SECTION}`,
  },
  {
    label: "Pricing",
    href: `#${MarketingLandingPageSectionIds.PRICING_SECTION}`,
  },
  {
    label: "FAQ",
    href: `#${MarketingLandingPageSectionIds.FAQ_SECTION}`,
  },
];

export default landingPageNavLinks;
