"use client";

import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import { cn } from "@schemavaults/ui";
import { ChevronDown } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

export interface FAQEntry {
  id: string;
  question: string;
  /** Rendered answer. May contain links. */
  answer: ReactNode;
  /**
   * Plain-text version of the same answer, used for the FAQPage structured
   * data that search engines read. Keep it in sync with `answer`.
   */
  answerText: string;
}

export interface FAQSectionProps {
  entries?: readonly FAQEntry[];
}

/**
 * Objection handling. Every entry here maps to a reason a qualified visitor
 * closes the tab without signing up: "how is this different from what I
 * already have?", "will my data be held hostage?", "what does it cost me to
 * try?".
 *
 * Keep answers short, concrete and honest -- a vague answer reads as a dodge
 * and costs more trust than saying "not yet".
 */
function useDefaultFAQEntries(): readonly FAQEntry[] {
  const emails = useOrgEmailAddresses();
  const privateBeta: boolean = usePrivateBeta();

  const vaultVsDatabase: string =
    "A vault is a graph store with a schema contract on top of it. Every read and write is validated against the schema you defined, so the data you get back is already the shape your code expects -- no defensive parsing, and no schema drift between services. You get the flexibility of a graph with the guarantees of a strict type system.";
  const vsValidationLibrary: string =
    "Validation libraries check data at one boundary, in one codebase. SchemaVaults makes a schema a shared artifact: define it once, then your frontend, your backend, your pipelines and your agents all read and write the same validated type. The storage layer enforces it, so a service that forgets to validate still cannot write bad data.";
  const agents: string =
    "Agents are good at producing plausible output and bad at producing consistent output. When an agent reads and writes through a vault over Model Context Protocol, it sees your schemas, and anything that does not conform is rejected at the write -- so malformed agent output becomes a caught error instead of corrupted state you discover weeks later.";
  const dataOwnership: string =
    "Your choice. Run your vault on our managed cloud, in-memory for fast local development and tests, or entirely inside your own datacenter or compute cluster. Self-hosting is available on Enterprise, and your schemas are portable between every option, so starting on our cloud does not lock you in.";
  const schemaChanges: string =
    "You can evolve a schema and keep existing data readable, instead of coordinating one breaking migration across every service that touches the vault at the same time.";
  const gettingStarted: string = privateBeta
    ? "Join the launch waitlist above and we will email you an invite code as capacity opens up. If you already have a code from us, you can redeem it and start building right now. If you have a specific use case you want to pilot, write to us and we will prioritise it."
    : "Minutes. Create a free account, define your first schema in the visual editor (or just describe it to our AI), then point an SDK or an MCP-enabled agent at the vault. No credit card, and the free tier stays free.";
  const betaCharges: string =
    "No. Beta access is free, and we will tell you before anything changes. The free tier is permanent, so you can keep a project running on it after launch.";
  const support: string = `Every plan includes support, and during the beta you are talking directly to the people building the product. Reach us at ${emails.supportEmail}, or email ${emails.salesEmail} to talk through a larger deployment.`;

  return [
    {
      id: "vs-database",
      question: "How is a vault different from a normal database?",
      answer: vaultVsDatabase,
      answerText: vaultVsDatabase,
    },
    {
      id: "vs-validation-library",
      question:
        "I already validate my data with Zod or Pydantic. Why add SchemaVaults?",
      answer: vsValidationLibrary,
      answerText: vsValidationLibrary,
    },
    {
      id: "agents",
      question: "What makes this better than letting my agent write JSON?",
      answer: agents,
      answerText: agents,
    },
    {
      id: "data-ownership",
      question: "Where does my data actually live? Can I self-host?",
      answer: dataOwnership,
      answerText: dataOwnership,
    },
    {
      id: "schema-changes",
      question: "What happens when my schema needs to change?",
      answer: schemaChanges,
      answerText: schemaChanges,
    },
    {
      id: "getting-started",
      question: privateBeta
        ? "How do I get access during the private beta?"
        : "How long does it take to get started?",
      answer: gettingStarted,
      answerText: gettingStarted,
    },
    {
      id: "beta-charges",
      question: "Will I be charged during the beta?",
      answer: betaCharges,
      answerText: betaCharges,
    },
    {
      id: "support",
      question: "Who do I talk to if I get stuck?",
      answer: (
        <>
          Every plan includes support, and during the beta you are talking
          directly to the people building the product. Reach us at{" "}
          <a
            href={`mailto:${emails.supportEmail}`}
            className="text-primary hover:underline underline-offset-4"
          >
            {emails.supportEmail}
          </a>
          , or email{" "}
          <a
            href={`mailto:${emails.salesEmail}`}
            className="text-primary hover:underline underline-offset-4"
          >
            {emails.salesEmail}
          </a>{" "}
          to talk through a larger deployment.
        </>
      ),
      answerText: support,
    },
  ];
}

/**
 * Serialise FAQPage structured data so search engines can surface these
 * answers directly. `<` is escaped so the payload can never terminate the
 * surrounding script tag.
 */
function buildFAQStructuredData(entries: readonly FAQEntry[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry: FAQEntry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answerText,
      },
    })),
  }).replace(/</g, "\\u003c");
}

export function FAQSection({ entries }: FAQSectionProps): ReactElement {
  const defaultEntries: readonly FAQEntry[] = useDefaultFAQEntries();
  const faqEntries: readonly FAQEntry[] = entries ?? defaultEntries;

  return (
    <section
      id={MarketingLandingPageSectionIds.FAQ_SECTION}
      className={cn(
        "py-24",
        "w-full",
        "scroll-mt-16",
        "bg-muted/50",
        "flex justify-center items-start",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-10 md:mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Questions, answered
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground text-lg">
            The things technical evaluators ask us most often.
          </p>
        </div>

        {/* Native <details> elements: every answer is in the HTML payload, so
            it is crawlable and readable even before JavaScript loads. */}
        <div className="max-w-3xl mx-auto w-full divide-y divide-border rounded-lg border bg-background">
          {faqEntries.map((entry: FAQEntry) => (
            <details key={entry.id} className="group px-5 py-4">
              <summary
                className={cn(
                  "flex flex-row flex-nowrap items-center justify-between gap-4",
                  "cursor-pointer list-none",
                  "font-medium text-left",
                  "hover:text-primary transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
                )}
              >
                {entry.question}
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-3 text-muted-foreground leading-relaxed">
                {entry.answer}
              </div>
            </details>
          ))}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: buildFAQStructuredData(faqEntries),
          }}
        />
      </div>
    </section>
  );
}

export default FAQSection;
