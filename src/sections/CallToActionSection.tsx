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
        "scroll-mt-16",
        "flex justify-center items-start",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {privateBeta
                ? "Be first in line for early access"
                : "Ready to simplify how you work with data?"}
            </h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground text-lg">
              {privateBeta ? (
                <>
                  Leave your email and we will send you an invite code for{" "}
                  <Wordmark /> as soon as a spot opens up — plus a short note
                  when early access goes live.
                </>
              ) : (
                <>
                  Create a free <Wordmark /> account and define your first
                  schema in minutes. Or leave your email and we will keep you
                  posted on what we ship.
                </>
              )}
            </p>
          </div>

          {!privateBeta && (
            <div className="flex justify-center">
              <Button size="lg" asChild>
                <a
                  href={registerHref}
                  className="flex flex-row flex-nowrap gap-2 items-center justify-center"
                >
                  Start free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          )}

          <JoinMailingListForm />

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`mailto:${emails.salesEmail}?subject=${encodeURIComponent(
                "SchemaVaults sales enquiry",
              )}`}
            >
              <Button
                variant="outline"
                size="lg"
                className="flex flex-row flex-nowrap gap-2 items-center justify-start w-full sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Sales
              </Button>
            </Link>
            <Link
              href={`mailto:${emails.supportEmail}?subject=${encodeURIComponent(
                "SchemaVaults support request",
              )}`}
            >
              <Button
                variant="outline"
                size="lg"
                className="flex flex-row flex-nowrap gap-2 items-center justify-start w-full sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Support
              </Button>
            </Link>
          </div>

          {/* Honest microcopy: the old line promised "Try Free - Cancel
              anytime" even while sign-up required an invite code. */}
          <p className="text-sm text-muted-foreground">
            {privateBeta
              ? "Free during the beta • No credit card • We only email you about early access"
              : "Free tier forever • No setup fees • Cancel anytime"}
          </p>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
