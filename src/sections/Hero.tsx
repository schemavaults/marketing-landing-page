"use client";

import JoinMailingListForm from "@/components/JoinMailingListForm";
import SchemaShapeIllustration from "@/components/SchemaShapeIllustration";
import usePrimaryCallToAction, {
  type PrimaryCallToAction,
} from "@/hooks/usePrimaryCallToAction";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import useTrackEvent, { type TrackEvent } from "@/hooks/useTrackEvent";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { Button, cn, Wordmark } from "@schemavaults/ui";
import { ArrowRight, KeyRound, CodeXml, ServerCog, ShieldCheck } from "lucide-react";
import type { ReactElement } from "react";

const HERO_HEADING_ID = "hero-heading" as const;

/**
 * Claims that are already made elsewhere on the page, surfaced above the fold
 * so a first-time visitor sees what makes the product different before they
 * decide whether to keep scrolling.
 */
const PROOF_POINTS = [
  { Icon: ShieldCheck, label: "Every write validated against its schema" },
  { Icon: ServerCog, label: "Our cloud, in-memory, or your datacenter" },
  { Icon: CodeXml, label: "TypeScript SDKs + MCP for agents" },
] as const;

export function HeroSection(): ReactElement {
  const cta: PrimaryCallToAction = usePrimaryCallToAction();
  const registerHref: string = useRegisterPageHref();
  const track: TrackEvent = useTrackEvent();

  return (
    <section
      id={MarketingLandingPageSectionIds.HERO_SECTION}
      aria-labelledby={HERO_HEADING_ID}
      className={cn(
        "w-full min-h-screen",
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

          {cta.waitlist ? (
            /**
             * Invite-only: ask for the email here rather than scrolling the
             * visitor to the bottom of the page to find the only form.
             */
            <div className="mt-2 flex w-full max-w-xl flex-col gap-3">
              <JoinMailingListForm
                source="hero"
                note="Be first in line for early access. One email when it opens."
              />
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                <Button size="lg" variant="outline" asChild>
                  <a
                    href={`#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`}
                    onClick={() =>
                      track("cta_click", { source: "hero", action: "how_it_works" })
                    }
                  >
                    See how it works
                  </a>
                </Button>
                <Button size="lg" variant="ghost" className="gap-2" asChild>
                  <a
                    href={registerHref}
                    onClick={() =>
                      track("cta_click", { source: "hero", action: "invite_code" })
                    }
                  >
                    <KeyRound className="size-4" aria-hidden="true" />
                    Register with invite code
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Button size="lg" className="gap-2" asChild>
                <a
                  href={cta.href}
                  onClick={() =>
                    track("cta_click", { source: "hero", action: "register" })
                  }
                >
                  {cta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href={`#${MarketingLandingPageSectionIds.HOW_IT_WORKS_FEATURES_FLOW_SECTION}`}
                  onClick={() =>
                    track("cta_click", { source: "hero", action: "how_it_works" })
                  }
                >
                  See how it works
                </a>
              </Button>
            </div>
          )}

          <ul className="mt-2 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-5">
            {PROOF_POINTS.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon
                  className="size-4 shrink-0 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <SchemaShapeIllustration className="mx-auto lg:mr-0" />
      </div>
    </section>
  );
}

export default HeroSection;
