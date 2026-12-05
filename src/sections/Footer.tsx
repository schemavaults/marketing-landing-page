"use client";

import type { default as LinkComponent } from "next/link";
import { ThemeSelector, Wordmark } from "@schemavaults/ui";
import type { ImageProps } from "next/image";
import type { FC, ReactElement } from "react";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import landingPageNavLinks, {
  type LandingPageNavLink,
} from "@/lib/landingPageNavLinks";

/**
 * Optional destinations that only exist once the corresponding page has been
 * published. Anything left undefined is omitted from the footer rather than
 * rendered as a link to "#": a footer full of links that go nowhere reads as
 * an abandoned site, and missing-but-expected legal pages are one of the first
 * things procurement checks.
 */
export interface FooterSiteLinks {
  about?: string;
  docs?: string;
  apiReference?: string;
  blog?: string;
  careers?: string;
  status?: string;
  community?: string;
  privacyPolicy?: string;
  termsOfService?: string;
  cookiePolicy?: string;
}

export interface FooterProps {
  logoHref: string;
  Link: typeof LinkComponent;
  Image: FC<ImageProps>;
  siteLinks?: FooterSiteLinks;
}

interface ResolvedLink {
  label: string;
  href: string;
}

function compact(
  entries: readonly (readonly [string, string | undefined])[],
): ResolvedLink[] {
  const resolved: ResolvedLink[] = [];
  for (const [label, href] of entries) {
    if (typeof href === "string" && href.length > 0) {
      resolved.push({ label, href });
    }
  }
  return resolved;
}

export function Footer({
  Link,
  Image,
  logoHref,
  siteLinks = {},
}: FooterProps): ReactElement {
  const currentDate = new Date();
  const emails = useOrgEmailAddresses();

  const productLinks: ResolvedLink[] = [
    ...landingPageNavLinks.map((link: LandingPageNavLink) => ({
      label: link.label,
      href: link.href,
    })),
    ...compact([
      ["Documentation", siteLinks.docs],
      ["API Reference", siteLinks.apiReference],
    ]),
  ];

  const companyLinks: ResolvedLink[] = [
    ...compact([
      ["About", siteLinks.about],
      ["Blog", siteLinks.blog],
      ["Careers", siteLinks.careers],
    ]),
    { label: "Mailing Lists", href: "https://mail.schemavaults.com" },
    { label: "Contact", href: `mailto:${emails.supportEmail}` },
  ];

  const supportLinks: ResolvedLink[] = [
    { label: "Auth Help Center", href: "https://auth.schemavaults.com/help" },
    ...compact([
      ["Community", siteLinks.community],
      ["Status", siteLinks.status],
    ]),
    { label: "Contact Support", href: `mailto:${emails.supportEmail}` },
    { label: "Contact Sales", href: `mailto:${emails.salesEmail}` },
  ];

  const legalLinks: ResolvedLink[] = compact([
    ["Privacy Policy", siteLinks.privacyPolicy],
    ["Terms of Service", siteLinks.termsOfService],
    ["Cookie Policy", siteLinks.cookiePolicy],
  ]);

  const columns: readonly { heading: string; links: ResolvedLink[] }[] = [
    { heading: "Product", links: productLinks },
    { heading: "Company", links: companyLinks },
    { heading: "Support", links: supportLinks },
  ];

  return (
    <footer className="border-t bg-muted/50">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image
                src={logoHref}
                alt="SchemaVaults Logo"
                width={40}
                height={40}
              />
              <Wordmark className="text-xl" />
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Type-safe data for AI agents, workflows, and apps. Define your
              schemas once; validate, store and re-use them everywhere.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.heading} className="space-y-4">
              <h4 className="text-sm font-semibold">{column.heading}</h4>
              <ul className="space-y-2 text-sm">
                {column.links.map((link: ResolvedLink) => (
                  <li key={`${column.heading}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col gap-4 sm:flex-row justify-between items-center">
          <p className="text-xs text-muted-foreground" suppressHydrationWarning>
            &copy; {currentDate.getFullYear()} <Wordmark />. All rights
            reserved.
          </p>
          <ThemeSelector variant="segmented" size="sm" />
          {legalLinks.length > 0 ? (
            <div className="flex space-x-4 text-xs text-muted-foreground">
              {legalLinks.map((link: ResolvedLink) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ) : (
            <div aria-hidden className="hidden sm:block" />
          )}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
