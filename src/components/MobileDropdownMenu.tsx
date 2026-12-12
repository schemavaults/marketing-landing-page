"use client";

import useLoginPageHref from "@/hooks/useLoginPageHref";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { headerNavLinks } from "./Header";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  ThemeSelector,
} from "@schemavaults/ui";
import { LogIn, Mail, Menu, UserPlus } from "lucide-react";
import Link from "next/link";
import { ReactElement } from "react";

export interface MobileDropdownMenuProps {
  triggerClassName?: string;
}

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
      <DropdownMenuContent className="w-60" align="end">
        {/* Small screens previously had no way to reach any section of the
            page from the header -- only login/register. */}
        <DropdownMenuLabel>Explore</DropdownMenuLabel>
        {headerNavLinks.map((navLink) => (
          <DropdownMenuItem
            key={navLink.sectionId}
            className={menuItemClassName}
            asChild
          >
            <a href={`#${navLink.sectionId}`}>{navLink.label}</a>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        <DropdownMenuLabel>
          {privateBeta ? "Early Access" : "Get Started"}
        </DropdownMenuLabel>
        {privateBeta && (
          <DropdownMenuItem className={menuItemClassName} asChild>
            <a
              href={`#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`}
            >
              <Mail className={menuItemIconClassName} />
              Join the waitlist
            </a>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem className={menuItemClassName} asChild>
          <Link href={registerHref}>
            <UserPlus className={menuItemIconClassName} />
            {privateBeta ? "Register with invite code" : "Create free account"}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className={menuItemClassName} asChild>
          <Link href={loginHref}>
            <LogIn className={menuItemIconClassName} />
            Sign in
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <div className="px-2 py-1.5 flex justify-start">
          <ThemeSelector variant="compact" />
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default MobileDropdownMenu;
