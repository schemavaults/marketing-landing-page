"use client";

import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { cn } from "@schemavaults/ui";
import { ChevronDown } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

interface FaqEntry {
  id: string;
  question: string;
  answer: ReactNode;
}

/**
 * Objection handling. Every question here is one a prospect would otherwise
 * leave the page to answer (or simply leave over). Keep answers short,
 * concrete and honest — a hedge reads worse than a plain "not yet".
 */
export function FaqSection(): ReactElement {
  const emails = useOrgEmailAddresses();
  const privateBeta: boolean = usePrivateBeta();

  const faqs: readonly FaqEntry[] = [
    ...(privateBeta
      ? [
          {
            id: "beta",
            question: "When can I actually use it?",
            answer: (
              <>
                SchemaVaults is in private beta today. Join the waitlist above
                and we will email you when early access opens — we invite people
                in order. If you already have an invite code you can register
                right now.
              </>
            ),
          } satisfies FaqEntry,
        ]
      : []),
    {
      id: "vs-database",
      question: "How is a vault different from a normal database?",
      answer: (
        <>
          A vault is a graph store with a schema enforced at write time. You get
          the flexibility of a graph — nested and referenced data, no up-front
          migration ceremony for every relationship — with the guarantee a
          relational database gives you that what comes out matches what you
          declared.
        </>
      ),
    },
    {
      id: "hosting",
      question: "Where does my data live? Can I self-host?",
      answer: (
        <>
          Your choice. Run on our managed cloud, keep a vault in memory for fast
          local access, or deploy into your own datacenter or compute cluster.
          Self-hosting and bring-your-own-compute are available on the
          Enterprise plan.
        </>
      ),
    },
    {
      id: "no-code",
      question: "Do I have to write code to use it?",
      answer: (
        <>
          No. You can define a schema in the visual editor, or describe what you
          are storing to the agentic chatbot and have it drafted for you. If you
          would rather work in code, the TypeScript SDKs give you the same
          schemas as end-to-end types.
        </>
      ),
    },
    {
      id: "agents",
      question: "What does this give my AI agents?",
      answer: (
        <>
          Agents read and write vault data through Model Context Protocol (MCP)
          against the same schemas as the rest of your stack. Their memories and
          artifacts are validated on the way in, so an agent cannot quietly
          invent a field or drop a required one.
        </>
      ),
    },
    {
      id: "migration",
      question: "What if my schema changes later?",
      answer: (
        <>
          Schemas are versioned and composable — nest them inside other schemas
          and re-use them across vaults. Because every consumer reads the same
          definition, a change shows up in one place rather than in every
          service that happened to hard-code the shape.
        </>
      ),
    },
    {
      id: "contact",
      question: "I have a question that is not answered here.",
      answer: (
        <>
          Email{" "}
          <a
            className="text-primary underline underline-offset-4"
            href={`mailto:${emails.salesEmail}`}
          >
            {emails.salesEmail}
          </a>{" "}
          for anything commercial, or{" "}
          <a
            className="text-primary underline underline-offset-4"
            href={`mailto:${emails.supportEmail}`}
          >
            {emails.supportEmail}
          </a>{" "}
          for technical questions. A human replies.
        </>
      ),
    },
  ];

  return (
    <section
      id={MarketingLandingPageSectionIds.FAQ_SECTION}
      className={cn(
        "w-full py-20 md:py-24 scroll-mt-20",
        "flex justify-center items-start",
        "bg-muted/30",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Questions worth asking first
            </h2>
            <p className="text-muted-foreground text-lg text-pretty">
              The things people want to know before they trust a platform with
              their data.
            </p>
          </div>

          {/*
            Native <details> rather than the UI kit's Accordion: the answers
            stay in the server-rendered HTML, so search engines index them and
            the section still works before (or without) hydration.
          */}
          <div className="divide-y rounded-lg border bg-background">
            {faqs.map((faq: FaqEntry) => (
              <details key={faq.id} className="group px-5">
                <summary
                  className={cn(
                    "flex cursor-pointer list-none items-center justify-between gap-4",
                    "py-4 text-left font-medium",
                    "hover:text-primary focus-visible:outline-none",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  )}
                >
                  {faq.question}
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-5 pr-8 text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
