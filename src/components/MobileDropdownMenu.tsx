"use client";

import useLoginPageHref from "@/hooks/useLoginPageHref";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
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
  LayoutList,
  LogIn,
  Mail,
  Menu,
  Route,
  Tag,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactElement } from "react";

export interface MobileDropdownMenuProps {
  triggerClassName?: string;
}

interface MobileMenuSectionLink {
  readonly href: string;
  readonly label: string;
  readonly Icon: LucideIcon;
}

/**
 * The same in-page navigation the desktop header shows. Without these, a
 * visitor on a phone has no way to reach pricing, features or the waitlist
 * except by scrolling the whole page.
 */
const SECTION_LINKS: readonly MobileMenuSectionLink[] = [
  {
    href: `#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`,
    label: "How It Works",
    Icon: Route,
  },
  {
    href: `#${MarketingLandingPageSectionIds.FEATURES_SECTION}`,
    label: "Features",
    Icon: LayoutList,
  },
  {
    href: `#${MarketingLandingPageSectionIds.PRICING_SECTION}`,
    label: "Pricing",
    Icon: Tag,
  },
  {
    href: `#${MarketingLandingPageSectionIds.FAQ_SECTION}`,
    label: "FAQ",
    Icon: CircleHelp,
  },
  {
    href: `#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`,
    label: "Mailing List",
    Icon: Mail,
  },
];

export function MobileDropdownMenu({
  triggerClassName,
}: MobileDropdownMenuProps): ReactElement {
  const loginHref: string = useLoginPageHref();
  const registerHref: string = useRegisterPageHref();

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
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>Navigation Menu</DropdownMenuLabel>
        {SECTION_LINKS.map((link: MobileMenuSectionLink) => (
          <DropdownMenuItem key={link.href} className={menuItemClassName} asChild>
            <Link href={link.href}>
              <link.Icon className={menuItemIconClassName} aria-hidden="true" />
              {link.label}
            </Link>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        <DropdownMenuItem className={menuItemClassName} asChild>
          <Link href={loginHref}>
            <LogIn className={menuItemIconClassName} aria-hidden="true" />
            Login
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem className={menuItemClassName} asChild>
          <Link href={registerHref}>
            <UserPlus className={menuItemIconClassName} aria-hidden="true" />
            Register
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default MobileDropdownMenu;
