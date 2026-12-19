"use client";

import JoinMailingListForm from "@/components/JoinMailingListForm";
import { Button, Wordmark } from "@schemavaults/ui";
import { cn } from "@schemavaults/ui";
import type { ReactElement } from "react";
import type { default as LinkComponent } from "next/link";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import usePrimaryCallToAction, {
  type PrimaryCallToAction,
} from "@/hooks/usePrimaryCallToAction";
import useTrackEvent, { type TrackEvent } from "@/hooks/useTrackEvent";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { ArrowRight, Mail } from "lucide-react";

const CTA_HEADING_ID = "call-to-action-heading" as const;

export interface CTASectionProps {
  Link: typeof LinkComponent;
}

export function CTASection({ Link }: CTASectionProps): ReactElement {
  const emails = useOrgEmailAddresses();
  const cta: PrimaryCallToAction = usePrimaryCallToAction();
  const track: TrackEvent = useTrackEvent();

  return (
    <section
      id={MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}
      aria-labelledby={CTA_HEADING_ID}
      className={cn("py-24", "w-full", "flex justify-center items-start")}
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2
              id={CTA_HEADING_ID}
              className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
            >
              Ready to simplify how you work with data?
            </h2>
            {cta.waitlist ? (
              <p className="mx-auto max-w-[600px] text-muted-foreground text-lg">
                <Wordmark /> is in private beta. Leave your email and
                you&apos;ll be among the first invited when early access opens.
              </p>
            ) : (
              <p className="mx-auto max-w-[600px] text-muted-foreground text-lg">
                Create your first vault on the Free plan in minutes — no card
                required. Leave your email below to follow what ships next.
              </p>
            )}
          </div>

          {!cta.waitlist && (
            <div className="flex justify-center">
              <Button size="lg" className="gap-2" asChild>
                <a
                  href={cta.href}
                  onClick={() =>
                    track("cta_click", {
                      source: "call-to-action",
                      action: "register",
                    })
                  }
                >
                  {cta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          )}

          <JoinMailingListForm
            className="mx-auto max-w-md"
            source="call-to-action"
            submitLabel={cta.waitlist ? "Get early access" : "Keep me posted"}
            note={
              cta.waitlist
                ? "One email when early access opens. No newsletter blasts."
                : "Occasional product updates. Unsubscribe anytime."
            }
          />

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`mailto:${emails.salesEmail}`}
              onClick={() =>
                track("cta_click", {
                  source: "call-to-action",
                  action: "contact_sales",
                })
              }
            >
              <Button
                variant="outline"
                size="lg"
                className="flex flex-row flex-nowrap gap-2 items-center justify-start"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Sales
              </Button>
            </Link>
            <Link href={`mailto:${emails.supportEmail}`}>
              <Button
                variant="outline"
                size="lg"
                className="flex flex-row flex-nowrap gap-2 items-center justify-start"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Support
              </Button>
            </Link>
          </div>

          {/*
            During the private beta there is nothing to try or cancel yet, so
            the reassurance line says what is actually true instead.
          */}
          <p className="text-sm text-muted-foreground">
            {cta.waitlist
              ? "Free plan at launch • No card to join the waitlist • Unsubscribe anytime"
              : "Try free • No setup fees • Cancel anytime"}
          </p>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
