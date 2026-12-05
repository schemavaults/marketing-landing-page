"use client";

import usePrivateBeta from "@/hooks/usePrivateBeta";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { BackgroundBlur, Badge, Button, cn, Wordmark } from "@schemavaults/ui";
import { ArrowRight, BookOpenText, Check, Mail } from "lucide-react";
import type { ReactElement } from "react";

const backgroundImageHref =
  "/media/marketing-landing-page/hero-background.webp";

const description: string =
  "lets you define your data types once as schemas, then re-use and compose" +
  " them to validate and store data across your workflows, websites, mobile" +
  " apps, and content management systems.";

/**
 * Short, scannable proof points shown directly under the hero CTAs.
 * Each one restates a capability claimed elsewhere on this page, so a visitor
 * who never scrolls still learns what makes the product different.
 */
const heroProofPoints: readonly string[] = [
  "Self-host or run on our cloud",
  "MCP-native for AI agents",
  "End-to-end TypeScript types",
];

function HeroSectionBackgroundContent(): ReactElement {
  return (
    <div className="w-full h-full">
      {/* Decorative only: the headline carries the meaning, so this image is
          hidden from assistive technology rather than given a redundant alt. */}
      <img
        className="object-cover w-full h-full"
        src={backgroundImageHref}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}

function HeroSectionContent(): ReactElement {
  const privateBeta: boolean = usePrivateBeta();
  const registerHref: string = useRegisterPageHref();

  const waitlistHref = `#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`;
  const howItWorksHref = `#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`;

  return (
    <div
      className={cn(
        "w-full min-h-[100svh]",
        "flex flex-col items-center justify-center",
        "gap-4 md:gap-5",
        "pt-24 pb-16 md:pt-28 md:pb-20",
        "px-4 md:px-8 lg:px-16 xl:px-32",
      )}
    >
      {privateBeta && (
        <Badge
          variant="secondary"
          className="mb-1 backdrop-blur-sm bg-background/70"
        >
          Private beta &mdash; now taking launch signups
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
        Type-safe data for AI agents, workflows, and apps
      </h1>

      <p
        className={cn(
          "max-w-[85vw] md:max-w-[65vw] lg:max-w-[58vw] xl:max-w-[50vw]",
          "text-center text-base md:text-lg text-muted-foreground text-pretty",
        )}
      >
        <Wordmark /> {description}
      </p>

      {/* Primary action first, so it is the first thing read on mobile and the
          first thing tabbed to with a keyboard. */}
      <div className="flex flex-col flex-nowrap sm:flex-wrap sm:flex-row gap-3 md:gap-4 items-center justify-center mt-2 w-full sm:w-auto">
        {privateBeta ? (
          <Button size="lg" asChild className="w-full sm:w-auto">
            <a
              href={waitlistHref}
              className="flex flex-row flex-nowrap gap-2 items-center justify-center"
            >
              <Mail className="h-4 w-4" />
              Join the launch waitlist
            </a>
          </Button>
        ) : (
          <Button size="lg" asChild className="w-full sm:w-auto">
            <a
              href={registerHref}
              className="flex flex-row flex-nowrap gap-2 items-center justify-center"
            >
              Get started free
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        )}

        <Button
          size="lg"
          variant="outline"
          asChild
          className="w-full sm:w-auto backdrop-blur-sm bg-background/60"
        >
          <a
            href={howItWorksHref}
            className="flex flex-row flex-nowrap gap-2 items-center justify-center"
          >
            <BookOpenText className="h-4 w-4" />
            See how it works
          </a>
        </Button>
      </div>

      {/* In private beta the invite-code path is a real but secondary action:
          most visitors cannot use it, so it should not compete with the
          waitlist for attention. */}
      {privateBeta && (
        <a
          href={registerHref}
          className={cn(
            "text-sm text-muted-foreground",
            "underline underline-offset-4",
            "hover:text-foreground transition-colors",
            "inline-flex flex-row flex-nowrap gap-1 items-center",
          )}
        >
          Already have an invite code? Register here
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      )}

      <ul
        className={cn(
          "mt-3 md:mt-4",
          "flex flex-col sm:flex-row flex-wrap",
          "gap-x-6 gap-y-2 items-center justify-center",
          "text-sm text-muted-foreground",
        )}
      >
        {heroProofPoints.map((point: string) => (
          <li
            key={point}
            className="flex flex-row flex-nowrap gap-1.5 items-center"
          >
            <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HeroSection(): ReactElement {
  return (
    <section
      id={MarketingLandingPageSectionIds.HERO_SECTION}
      className="w-full min-h-[100svh] h-auto overflow-hidden"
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
