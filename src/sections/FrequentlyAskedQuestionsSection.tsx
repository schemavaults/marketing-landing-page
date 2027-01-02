"use client";

import { cn, Wordmark } from "@schemavaults/ui";
import { ChevronDown } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";

const FAQ_HEADING_ID = "faq-heading" as const;

export interface FrequentlyAskedQuestion {
  /** Stable id used as the accordion item value. */
  id: string;
  question: string;
  answer: ReactNode;
}

export interface FrequentlyAskedQuestionsSectionProps {
  /**
   * Overrides the default questions. Every answer in the default set only
   * restates a claim made elsewhere on this page, so keep new entries to
   * things the product actually does today.
   */
  questions?: readonly FrequentlyAskedQuestion[];
}

/**
 * Answers the objections a prospective user has after reading the pricing
 * table but before handing over an email address: what a vault actually is,
 * whether they have to write code, where their data lives, and how to get in.
 */
export function FrequentlyAskedQuestionsSection({
  questions,
}: FrequentlyAskedQuestionsSectionProps = {}): ReactElement {
  const privateBeta: boolean = usePrivateBeta();
  const { salesEmail, supportEmail } = useOrgEmailAddresses();

  const defaultQuestions: readonly FrequentlyAskedQuestion[] = [
    {
      id: "what-is-a-vault",
      question: "How is a vault different from a normal database?",
      answer: (
        <>
          A vault is a graph database whose contents are enforced by a schema
          you define — a specification for the shape of the data the vault will
          accept. You keep the flexibility of a graph instead of fixed
          relational tables, but every record that lands in the vault still has
          to match the shape you declared.
        </>
      ),
    },
    {
      id: "do-i-need-to-write-code",
      question: "Do I have to write code to use it?",
      answer: (
        <>
          No. You can define a schema in the visual schema editor, or just
          describe the data you are trying to store to the agentic chatbot. If
          you would rather work in code, the TypeScript SDKs give you the same
          schemas as end-to-end types in your frontend, backend and workflows.
        </>
      ),
    },
    {
      id: "where-does-my-data-live",
      question: "Can I keep my data on my own infrastructure?",
      answer: (
        <>
          Yes. A vault can be deployed on the <Wordmark /> cloud, in-memory for
          fast local access, or in your own datacenter or compute cluster.
          Enterprise plans add self-hosting options and bring-your-own
          compute and models.
        </>
      ),
    },
    {
      id: "how-do-agents-use-it",
      question: "How do AI agents read and write vault data?",
      answer: (
        <>
          Through the Model Context Protocol (MCP), so an agent stores its
          memories and artifacts in the shape your schema declares rather than
          in free-form text. Workflows and agents can also respond to
          real-time events on a vault, and know the type of the data they are
          handed at each stage.
        </>
      ),
    },
    {
      id: "reuse-schemas",
      question: "Can I reuse a schema across projects?",
      answer: (
        <>
          That is the point of the schema registry: write a schema once, nest
          it inside other schemas, and consume the same data types from every
          app and workflow that touches the vault — instead of redefining the
          same record three times and hoping the copies stay in sync.
        </>
      ),
    },
    privateBeta
      ? {
          id: "how-do-i-get-access",
          question: "How do I get access?",
          answer: (
            <>
              <Wordmark /> is in private beta. Join the waitlist below and we
              will email you when early access opens — we send a confirmation
              email first, and you can unsubscribe at any time. If you already
              have an invite code, register with it from the top of the page.
              Evaluating <Wordmark /> for a team?{" "}
              <a
                href={`mailto:${salesEmail}`}
                className="font-medium text-primary hover:underline"
              >
                Email sales
              </a>{" "}
              and we can talk about it directly.
            </>
          ),
        }
      : {
          id: "how-do-i-get-started",
          question: "What does it cost to get started?",
          answer: (
            <>
              Nothing. The Free plan is free forever and includes 1 GB of
              storage, 3 vaults and 5 schemas in the global registry, with no
              credit card to start. Paid plans are billed monthly, and you can
              move up a plan when you run out of room.
            </>
          ),
        },
    {
      id: "still-have-questions",
      question: "My question isn't here.",
      answer: (
        <>
          Email{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="font-medium text-primary hover:underline"
          >
            {supportEmail}
          </a>{" "}
          and a human will answer. For pricing, procurement or security review,{" "}
          <a
            href={`mailto:${salesEmail}`}
            className="font-medium text-primary hover:underline"
          >
            {salesEmail}
          </a>{" "}
          is the faster route.
        </>
      ),
    },
  ];

  const items: readonly FrequentlyAskedQuestion[] =
    questions ?? defaultQuestions;

  return (
    <section
      id={MarketingLandingPageSectionIds.FAQ_SECTION}
      aria-labelledby={FAQ_HEADING_ID}
      className={cn(
        "w-full py-24",
        // Clear the fixed, h-16 site header when linked to by anchor.
        "scroll-mt-16",
        "bg-muted/20",
        "flex justify-center items-start",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center space-y-4">
            <h2
              id={FAQ_HEADING_ID}
              className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
            >
              Questions, answered
            </h2>
            <p className="mx-auto max-w-[600px] text-lg text-muted-foreground">
              The things people ask us before they start building.
            </p>
          </div>

          {/*
            Native <details> rather than a JS accordion: every answer stays in
            the DOM for search engines and for Cmd-F, it works before React
            hydrates, and keyboard support comes for free.
          */}
          <div className="divide-y divide-border rounded-lg border bg-background/60">
            {items.map((item: FrequentlyAskedQuestion) => (
              <details key={item.id} id={item.id} className="group px-5">
                <summary
                  className={cn(
                    "flex cursor-pointer list-none items-center justify-between gap-4",
                    "py-5 text-left text-base font-semibold sm:text-lg",
                    "transition-colors hover:text-primary",
                    "focus-visible:outline-none focus-visible:ring-2",
                    "focus-visible:ring-ring focus-visible:ring-offset-2",
                    "[&::-webkit-details-marker]:hidden",
                  )}
                >
                  {item.question}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <div className="pb-5 pr-9 text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FrequentlyAskedQuestionsSection;
