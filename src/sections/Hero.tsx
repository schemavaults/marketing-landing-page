"use client";

import SchemaShapeIllustration from "@/components/SchemaShapeIllustration";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { Button, cn, Wordmark } from "@schemavaults/ui";
import { ArrowRight, KeyRound, Mail } from "lucide-react";
import type { ReactElement } from "react";

const HERO_HEADING_ID = "hero-heading" as const;

export function HeroSection(): ReactElement {
  const privateBeta: boolean = usePrivateBeta();
  const registerHref: string = useRegisterPageHref();

  return (
    <section
      id={MarketingLandingPageSectionIds.HERO_SECTION}
      aria-labelledby={HERO_HEADING_ID}
      className={cn(
        "w-full min-h-screen scroll-mt-16",
        "flex items-center justify-center",
        "bg-background",
        // Clear the fixed, h-16 site header.
        "pt-16",
      )}
    >
      <div
        className={cn(
          "container px-4 md:px-6",
          "py-12 md:py-16 lg:py-24",
          "grid items-center gap-12 lg:grid-cols-2 lg:gap-16",
        )}
      >
        <div className="flex flex-col items-start gap-6">
          <p className="rounded-full bg-blue-100 px-3 py-1.5 font-mono text-xs font-medium text-blue-800 dark:bg-blue-950 dark:text-blue-300 sm:text-sm">
            Type-safe data for AI agents, workflows &amp; apps
          </p>
          <h1
            id={HERO_HEADING_ID}
            className="text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl"
          >
            Define the shape.{" "}
            <span className="block text-blue-600 dark:text-blue-400">
              The vault follows.
            </span>
          </h1>
          <p className="max-w-xl text-pretty text-lg text-muted-foreground md:text-xl">
            With <Wordmark />, every vault is a graph database built from a
            schema. Describe your data once, and every record your apps,
            workflows and AI agents write lands in exactly that shape.
          </p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            {privateBeta ? (
              <Button size="lg" className="gap-2" asChild>
                <a
                  href={`#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`}
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Join the launch waitlist
                </a>
              </Button>
            ) : (
              <Button size="lg" className="gap-2" asChild>
                <a href={registerHref}>
                  Get started
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            )}
            <Button size="lg" variant="outline" asChild>
              <a
                href={`#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`}
              >
                See how it works
              </a>
            </Button>
            {privateBeta && (
              <Button size="lg" variant="ghost" className="gap-2" asChild>
                <a href={registerHref}>
                  <KeyRound className="size-4" aria-hidden="true" />
                  Register with invite code
                </a>
              </Button>
            )}
          </div>
          {/* Set expectations right under the button, where the hesitation is. */}
          <p className="text-sm text-muted-foreground">
            {privateBeta
              ? "Private beta · Invites go out in batches · No spam, unsubscribe in one click"
              : "Free forever tier · No credit card required · Self-host or let us run it"}
          </p>
        </div>

        <SchemaShapeIllustration className="mx-auto lg:mr-0" />
      </div>
    </section>
  );
}

export default HeroSection;
