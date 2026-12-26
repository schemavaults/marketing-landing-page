"use client";

import JoinMailingListForm from "@/components/JoinMailingListForm";
import { Button, Wordmark } from "@schemavaults/ui";
import { cn } from "@schemavaults/ui";
import type { ReactElement } from "react";
import type { default as LinkComponent } from "next/link";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { ArrowRight, Mail } from "lucide-react";

export interface CTASectionProps {
  Link: typeof LinkComponent;
}

const CTA_HEADING_ID = "call-to-action-heading" as const;

/** Set expectations for the mailing list, so the address feels safe to give. */
const WAITLIST_PROMISES: readonly string[] = [
  "An invite as soon as your spot opens — we let people in in batches.",
  "A short note when something ships that changes how you would build on it.",
  "Nothing else. No drip sequence, and one click to unsubscribe.",
];

export function CTASection({ Link }: CTASectionProps): ReactElement {
  const emails = useOrgEmailAddresses();
  const privateBeta: boolean = usePrivateBeta();
  const registerHref: string = useRegisterPageHref();

  return (
    <section
      id={MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}
      aria-labelledby={CTA_HEADING_ID}
      className={cn(
        "py-24 scroll-mt-16",
        "w-full",
        "flex justify-center items-start",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2
              id={CTA_HEADING_ID}
              className="text-balance text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
            >
              {privateBeta
                ? "Get in while the beta is small"
                : "Ready to simplify how you work with data?"}
            </h2>
            <p className="mx-auto max-w-[600px] text-pretty text-muted-foreground text-lg">
              {privateBeta ? (
                <>
                  <Wordmark /> is in private beta. Leave your email and
                  we&apos;ll send you an invite — early members help shape the
                  schema editor and the SDKs before they settle.
                </>
              ) : (
                <>
                  Create your first vault in minutes. Define one schema, point
                  your app at it, and see what end-to-end type safety does to
                  your bug count.
                </>
              )}
            </p>
          </div>

          {privateBeta ? (
            <>
              <JoinMailingListForm submitLabel="Get my invite" />
              <ul className="mx-auto max-w-md space-y-2 text-left text-sm text-muted-foreground">
                {WAITLIST_PROMISES.map((promise: string) => (
                  <li key={promise} className="flex items-start gap-2">
                    <ArrowRight
                      className="mt-1 size-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="text-pretty">{promise}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="flex flex-col items-center gap-8">
              <div className="flex flex-col items-center gap-3">
                <Button size="lg" className="gap-2" asChild>
                  <a href={registerHref}>
                    Create your first vault
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <p className="text-sm text-muted-foreground">
                  Free forever tier · No credit card required
                </p>
              </div>

              {/* Not everyone is ready to sign up today; keep a low-commitment
                  way to stay in touch rather than losing the visitor. */}
              <div className="w-full space-y-3">
                <p className="text-sm text-muted-foreground">
                  Not ready yet? Get the occasional note when something ships.
                </p>
                <JoinMailingListForm submitLabel="Keep me posted" />
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={`mailto:${emails.salesEmail}`}>
              <Button
                variant="outline"
                size="lg"
                className="flex flex-row flex-nowrap gap-2 items-center justify-start"
              >
                <Mail className="h-4 w-4" />
                Contact Sales
              </Button>
            </Link>
            <Link href={`mailto:${emails.supportEmail}`}>
              <Button
                variant="outline"
                size="lg"
                className="flex flex-row flex-nowrap gap-2 items-center justify-start"
              >
                <Mail className="h-4 w-4" />
                Contact Support
              </Button>
            </Link>
          </div>

          <p className="text-sm text-muted-foreground">
            {privateBeta
              ? "Self-hosting available at launch · Export your schemas and data at any time"
              : "Free tier forever · No setup fees · Self-host or let us run it"}
          </p>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
