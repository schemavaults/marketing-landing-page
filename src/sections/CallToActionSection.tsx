"use client";

import JoinMailingListForm from "@/components/JoinMailingListForm";
import { Button, Wordmark } from "@schemavaults/ui";
import { cn } from "@schemavaults/ui";
import type { ReactElement } from "react";
import type { default as LinkComponent } from "next/link";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import trackEvent from "@/lib/analytics";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { ArrowRight, Mail } from "lucide-react";

export interface CTASectionProps {
  Link: typeof LinkComponent;
}

export function CTASection({ Link }: CTASectionProps): ReactElement {
  const emails = useOrgEmailAddresses();
  const privateBeta: boolean = usePrivateBeta();
  const registerHref: string = useRegisterPageHref();

  return (
    <section
      id={MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}
      className={cn(
        "py-24",
        "w-full",
        "flex justify-center items-start",
        "scroll-mt-20",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-balance">
              {privateBeta
                ? "Get early access to SchemaVaults"
                : "Ready to simplify how you work with data?"}
            </h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground text-lg text-pretty">
              {privateBeta ? (
                <>
                  <Wordmark /> is in private beta. Leave your email and
                  we&apos;ll invite you as soon as early access opens — no
                  invite code required.
                </>
              ) : (
                <>
                  Define your first schema and spin up a vault in minutes.
                  Start free, no credit card required.
                </>
              )}
            </p>
          </div>

          {privateBeta ? (
            <JoinMailingListForm
              location="call-to-action"
              submitLabel="Join the waitlist"
            />
          ) : (
            <div className="flex justify-center">
              <Button size="lg" asChild>
                <a
                  href={registerHref}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "call-to-action",
                      label: "Start building free",
                      destination: registerHref,
                    })
                  }
                  className="flex flex-row flex-nowrap gap-2 items-center justify-start"
                >
                  Start building free
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`mailto:${emails.salesEmail}`}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "call-to-action",
                  label: "Contact Sales",
                })
              }
            >
              <Button
                variant="outline"
                size="lg"
                className="flex flex-row flex-nowrap gap-2 items-center justify-start"
              >
                <Mail className="h-4 w-4" />
                Talk to sales
              </Button>
            </Link>
            <Link
              href={`mailto:${emails.supportEmail}`}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "call-to-action",
                  label: "Contact Support",
                })
              }
            >
              <Button
                variant="outline"
                size="lg"
                className="flex flex-row flex-nowrap gap-2 items-center justify-start"
              >
                <Mail className="h-4 w-4" />
                Contact support
              </Button>
            </Link>
          </div>

          {/*
            The previous "Try Free • No setup fees • Cancel anytime" line was
            not true during the private beta, when nothing can be tried yet.
            Mismatched reassurance costs more trust than it buys.
          */}
          <p className="text-sm text-muted-foreground">
            {privateBeta
              ? "Free tier at launch • No credit card • Unsubscribe any time"
              : "Free tier • No setup fees • Cancel anytime"}
          </p>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
