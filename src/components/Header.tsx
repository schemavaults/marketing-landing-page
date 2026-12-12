"use client";

import type { default as Link } from "next/link";
import { Button, cn, ThemeSelector, Wordmark } from "@schemavaults/ui";
import type { FC, ReactElement } from "react";
import type { ImageProps } from "next/image";
import useLoginPageHref from "@/hooks/useLoginPageHref";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import { MobileDropdownMenu } from "./MobileDropdownMenu";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";

export interface HeaderProps {
  brandHref: string;
  logoHref: string;
  Image: FC<ImageProps>;
  Link: typeof Link;
}

interface HeaderNavLink {
  label: string;
  sectionId: MarketingLandingPageSectionIds;
}

/**
 * Shared between the desktop nav and the mobile menu so the two can never
 * drift apart.
 */
export const headerNavLinks: readonly HeaderNavLink[] = [
  {
    label: "How It Works",
    sectionId:
      MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION,
  },
  {
    label: "Features",
    sectionId: MarketingLandingPageSectionIds.FEATURES_SECTION,
  },
  {
    label: "For Developers",
    sectionId: MarketingLandingPageSectionIds.SEE_IT_IN_CODE_SECTION,
  },
  {
    label: "Pricing",
    sectionId: MarketingLandingPageSectionIds.PRICING_SECTION,
  },
  {
    label: "FAQ",
    sectionId: MarketingLandingPageSectionIds.FAQ_SECTION,
  },
];

export function Header({
  brandHref,
  logoHref,
  Image,
  Link,
}: HeaderProps): ReactElement {
  const loginHref: string = useLoginPageHref();
  const registerHref: string = useRegisterPageHref();
  const privateBeta: boolean = usePrivateBeta();

  return (
    <header
      className={cn(
        "fixed top-0 z-50",
        "w-full",
        "border-b",
        "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        "px-2 md:px-4 lg:px-6 xl:px-8",
      )}
    >
      <div className="w-full flex h-16 items-center justify-between gap-2">
        <Link className="flex items-center space-x-2" href={brandHref}>
          <Image
            src={logoHref}
            alt="SchemaVaults Logo"
            width={40}
            height={40}
          />
          <Wordmark className="text-xl" />
        </Link>

        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
          {headerNavLinks.map((navLink: HeaderNavLink) => (
            <Link
              key={navLink.sectionId}
              href={`#${navLink.sectionId}`}
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {navLink.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-2 md:space-x-4">
          <ThemeSelector variant="compact" className="hidden md:inline-flex" />
          <Link href={loginHref}>
            <Button variant="ghost" size="sm" className="hidden md:inline-flex">
              Sign In
            </Button>
          </Link>

          {/* During the private beta the registration page needs an invite
              code, so the header's primary action points at the waitlist --
              the only action a cold visitor can actually complete. */}
          {privateBeta ? (
            <Button size="sm" asChild>
              <a
                href={`#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`}
              >
                Get Early Access
              </a>
            </Button>
          ) : (
            <Link href={registerHref}>
              <Button size="sm">Get Started Free</Button>
            </Link>
          )}

          <MobileDropdownMenu triggerClassName="lg:hidden" />
        </div>
      </div>
    </header>
  );
}

export default Header;
