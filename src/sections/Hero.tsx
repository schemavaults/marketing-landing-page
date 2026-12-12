"use client";

import usePrivateBeta from "@/hooks/usePrivateBeta";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { Badge, BackgroundBlur, Button, cn, Wordmark } from "@schemavaults/ui";
import {
  ArrowRight,
  BookOpenText,
  Check,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { ReactElement } from "react";

const backgroundImageHref =
  "/media/marketing-landing-page/hero-background.webp";
const description: string =
  "Define your data types once as schemas. Then re-use and compose them to validate & store data across your AI agents, workflows, websites, mobile apps, and content management systems — without re-writing the same types in every codebase.";

/**
 * Short, scannable proof points rendered directly under the hero CTAs.
 * These exist to answer the three objections a first-time visitor has before
 * they will click anything: "is my data locked in?", "do I have to write
 * code?", and "can I try it without paying?".
 */
const trustPoints: readonly string[] = [
  "End-to-end type safety",
  "Cloud, in-memory, or self-hosted",
  "MCP-native for AI agents",
  "Free tier, no credit card",
];

function HeroSectionBackgroundContent(): ReactElement {
  return (
    <div className="w-full h-full">
      {/* Decorative only: the hero's meaning lives in the headline, so the
          image is hidden from screen readers. Loaded eagerly because it is
          the largest element above the fold (LCP). */}
      <img
        className="object-cover w-full h-full"
        src={backgroundImageHref}
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        decoding="async"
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
        "w-full h-full min-h-[100svh]",
        "flex flex-col items-center justify-center",
        "gap-3 md:gap-5",
        // Offset the fixed 4rem header so centered content is never clipped
        "pt-24 pb-14 md:pt-20 md:pb-10",
        "px-4 md:px-8 lg:px-16 xl:px-32",
      )}
    >
      <Badge
        variant="outline"
        className={cn(
          "flex flex-row flex-nowrap items-center gap-1.5",
          "bg-background/70 backdrop-blur",
          "text-xs md:text-sm font-medium",
        )}
      >
        {privateBeta ? (
          <>
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Private beta — join the launch waitlist
          </>
        ) : (
          <>
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Now available — start free in minutes
          </>
        )}
      </Badge>

      <h1
        className={cn(
          "text-3xl sm:text-4xl md:text-5xl lg:text-6xl",
          "text-center text-balance",
          "font-bold max-w-[92vw] md:max-w-[80vw] lg:max-w-[64vw]",
          "tracking-tight",
        )}
      >
        Define your data once.
        <br className="hidden sm:inline" />{" "}
        <span className="whitespace-nowrap">Trust it everywhere.</span>
      </h1>

      <h2
        className={cn(
          "text-base sm:text-lg md:text-xl lg:text-2xl",
          "font-medium text-center tracking-tight text-muted-foreground",
          "max-w-[85vw] md:max-w-[70vw] lg:max-w-[56vw]",
        )}
      >
        <Wordmark /> is type-safe data storage for AI agents, workflows, and
        apps.
      </h2>

      <p
        className={cn(
          "max-w-[85vw] md:max-w-[65vw] lg:max-w-[58vw] xl:max-w-[50vw]",
          "text-sm sm:text-base",
          "text-center text-muted-foreground",
        )}
      >
        {description}
      </p>

      {/* One unmistakable primary action, one low-commitment secondary one.
          Extra choices above the fold measurably reduce click-through. */}
      <div className="flex flex-col flex-nowrap sm:flex-wrap sm:flex-row gap-3 md:gap-4 items-center justify-center mt-2 w-full sm:w-auto">
        {privateBeta ? (
          <Button size="lg" className="w-full sm:w-auto" asChild>
            <a
              href={`#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`}
              className="flex flex-row flex-nowrap gap-2 items-center justify-center"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Get early access
            </a>
          </Button>
        ) : (
          <Button size="lg" className="w-full sm:w-auto" asChild>
            <a
              href={registerHref}
              className="flex flex-row flex-nowrap gap-2 items-center justify-center"
            >
              Start free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        )}
        <Button
          size="lg"
          variant="outline"
          className="w-full sm:w-auto"
          asChild
        >
          <a
            href={`#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`}
            className="flex flex-row flex-nowrap gap-2 items-center justify-center"
          >
            <BookOpenText className="h-4 w-4" aria-hidden="true" />
            See how it works
          </a>
        </Button>
      </div>

      {privateBeta && (
        <p className="text-sm text-muted-foreground text-center">
          Already have an invite code?{" "}
          <a
            href={registerHref}
            className="text-primary font-medium hover:underline underline-offset-4"
          >
            Redeem it and start building
          </a>
        </p>
      )}

      <ul
        className={cn(
          "mt-2 md:mt-4",
          "flex flex-row flex-wrap items-center justify-center",
          "gap-x-4 gap-y-2",
          "text-xs md:text-sm text-muted-foreground",
          "max-w-[90vw] md:max-w-[70vw]",
        )}
      >
        {trustPoints.map((point: string) => (
          <li
            key={point}
            className="flex flex-row flex-nowrap items-center gap-1.5"
          >
            <Check
              className="h-3.5 w-3.5 text-green-600 dark:text-green-500 shrink-0"
              aria-hidden="true"
            />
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
      className={cn(
        "w-full",
        // svh keeps the hero fully visible on mobile browsers whose chrome
        // changes the viewport height while scrolling. h-auto + min-h means a
        // narrow screen grows the section rather than clipping the headline.
        "h-auto min-h-[100svh]",
        "overflow-hidden",
        "scroll-mt-16",
      )}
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
