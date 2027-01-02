"use client";

import useLoginPageHref from "@/hooks/useLoginPageHref";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@schemavaults/ui";
import {
  CircleHelp,
  LayoutGrid,
  LogIn,
  Mail,
  Menu,
  Route,
  Tag,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType, ReactElement } from "react";

export interface MobileDropdownMenuProps {
  triggerClassName?: string;
}

interface MobileNavigationLink {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
}

/**
 * The same in-page navigation the desktop header shows. Without it, a visitor
 * on a phone can only scroll: the header nav is `hidden md:flex`, so pricing,
 * the FAQ and the waitlist were unreachable from the menu.
 */
const SECTION_LINKS: readonly MobileNavigationLink[] = [
  {
    label: "How It Works",
    href: `#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`,
    Icon: Route,
  },
  {
    label: "Features",
    href: `#${MarketingLandingPageSectionIds.FEATURES_SECTION}`,
    Icon: LayoutGrid,
  },
  {
    label: "Pricing",
    href: `#${MarketingLandingPageSectionIds.PRICING_SECTION}`,
    Icon: Tag,
  },
  {
    label: "FAQ",
    href: `#${MarketingLandingPageSectionIds.FAQ_SECTION}`,
    Icon: CircleHelp,
  },
];

export function MobileDropdownMenu({
  triggerClassName,
}: MobileDropdownMenuProps): ReactElement {
  const loginHref: string = useLoginPageHref();
  const registerHref: string = useRegisterPageHref();
  const privateBeta: boolean = usePrivateBeta();

  const menuItemClassName: string = "hover:cursor-pointer";
  const menuItemIconClassName: string = "h-4 w-4 mr-2";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={triggerClassName}
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        <DropdownMenuLabel>Navigation Menu</DropdownMenuLabel>

        {SECTION_LINKS.map(({ label, href, Icon }: MobileNavigationLink) => (
          <Link key={href} href={href}>
            <DropdownMenuItem className={menuItemClassName}>
              <Icon className={menuItemIconClassName} />
              {label}
            </DropdownMenuItem>
          </Link>
        ))}

        <Link href={`#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`}>
          <DropdownMenuItem className={menuItemClassName}>
            <Mail className={menuItemIconClassName} />
            {privateBeta ? "Join the waitlist" : "Mailing List"}
          </DropdownMenuItem>
        </Link>

        <DropdownMenuSeparator />

        <Link href={loginHref}>
          <DropdownMenuItem className={menuItemClassName}>
            <LogIn className={menuItemIconClassName} />
            Login
          </DropdownMenuItem>
        </Link>

        <Link href={registerHref}>
          <DropdownMenuItem className={menuItemClassName}>
            <UserPlus className={menuItemIconClassName} />
            {privateBeta ? "Register with invite code" : "Register"}
          </DropdownMenuItem>
        </Link>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
