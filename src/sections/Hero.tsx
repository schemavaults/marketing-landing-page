"use client";

import JoinMailingListForm from "@/components/JoinMailingListForm";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import trackEvent from "@/lib/analytics";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { Badge, BackgroundBlur, Button, cn, Wordmark } from "@schemavaults/ui";
import {
  ArrowRight,
  BookOpenText,
  Cloud,
  Code2,
  ShieldCheck,
} from "lucide-react";
import type { ReactElement } from "react";

const backgroundImageHref =
  "/media/marketing-landing-page/hero-background.webp";

/**
 * The sub-headline carries the actual value proposition, so it leads with the
 * problem the product solves rather than restating the product category.
 */
const description: string =
  "Define your data types once as schemas, then store, validate and re-use them across your AI agents, workflows, websites, mobile apps and CMS — with end-to-end type safety.";

/** Short, verifiable reasons to keep reading. No invented metrics. */
const trustSignals: readonly { icon: typeof Code2; label: string }[] = [
  { icon: Code2, label: "TypeScript SDKs, or no code at all" },
  { icon: Cloud, label: "Managed cloud or self-hosted" },
  { icon: ShieldCheck, label: "Schema-enforced at write time" },
];

function HeroSectionBackgroundContent(): ReactElement {
  return (
    <div className="w-full h-full">
      {/* Decorative: hidden from assistive tech, eagerly loaded because it is
          the largest element above the fold. */}
      <img
        className="object-cover w-full h-full"
        src={backgroundImageHref}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}

function HeroSectionContent(): ReactElement {
  const privateBeta: boolean = usePrivateBeta();
  const registerHref: string = useRegisterPageHref();

  return (
    <div
      className={cn(
        "w-full min-h-[100svh]",
        "flex flex-col items-center justify-center",
        "gap-4 md:gap-5",
        "px-4 md:px-8 lg:px-16 xl:px-32",
        "py-24 md:py-28",
      )}
    >
      {privateBeta && (
        <Badge variant="secondary" className="px-3 py-1 text-xs font-medium">
          Private beta — early access opening soon
        </Badge>
      )}

      <h1
        className={cn(
          "text-4xl md:text-5xl lg:text-6xl",
          "text-center text-balance",
          "font-bold max-w-[90vw] md:max-w-[80vw] lg:max-w-[65vw]",
          "tracking-tight",
        )}
      >
        One schema. Every app, agent and workflow.
      </h1>

      <p
        className={cn(
          "max-w-[85vw] md:max-w-[65vw] lg:max-w-[52vw]",
          "text-center text-base md:text-lg text-muted-foreground text-pretty",
        )}
      >
        {description}
      </p>

      {/*
        In private beta the only conversion that exists is the waitlist, so the
        form is placed above the fold instead of only at the bottom of the page.
      */}
      {privateBeta ? (
        <div className="w-full max-w-md space-y-3 pt-1">
          <JoinMailingListForm
            location="hero"
            submitLabel="Get early access"
            reassurance="Be first in line when early access opens. No spam, unsubscribe any time."
          />
        </div>
      ) : (
        <div className="flex flex-col flex-nowrap sm:flex-wrap sm:flex-row gap-3 md:gap-4 items-center justify-center pt-1">
          <Button size="lg" asChild>
            <a
              href={registerHref}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "hero",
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

      <div className="flex flex-col flex-nowrap sm:flex-row sm:flex-wrap gap-3 items-center justify-center">
        <Button size="lg" variant="outline" asChild>
          <a
            href={`#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`}
            onClick={() =>
              trackEvent("cta_click", {
                location: "hero",
                label: "See how it works",
              })
            }
            className="flex flex-row flex-nowrap gap-2 items-center justify-start"
          >
            <BookOpenText className="h-4 w-4" />
            See how it works
          </a>
        </Button>
        {privateBeta && (
          <a
            href={registerHref}
            onClick={() =>
              trackEvent("cta_click", {
                location: "hero",
                label: "Redeem invite code",
                destination: registerHref,
              })
            }
            className={cn(
              "text-sm text-muted-foreground underline-offset-4",
              "hover:text-foreground hover:underline",
              "flex flex-row flex-nowrap gap-1 items-center",
            )}
          >
            Have an invite code? Redeem it
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      <ul
        className={cn(
          "flex flex-col sm:flex-row sm:flex-wrap",
          "gap-2 sm:gap-x-6 sm:gap-y-2",
          "items-center justify-center",
          "pt-4 text-xs md:text-sm text-muted-foreground",
        )}
      >
        {trustSignals.map(({ icon: Icon, label }) => (
          <li key={label} className="flex flex-row flex-nowrap items-center gap-2">
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>

      <p className="sr-only">
        <Wordmark /> is a schema-validated data platform.
      </p>
    </div>
  );
}

export function HeroSection(): ReactElement {
  return (
    <section
      id={MarketingLandingPageSectionIds.HERO_SECTION}
      className="w-full min-h-[100svh] overflow-hidden"
    >
      <BackgroundBlur
        background={HeroSectionBackgroundContent}
        foreground={HeroSectionContent}
        intensity="xs"
      />
    </section>
  );
}

export default HeroSection;
