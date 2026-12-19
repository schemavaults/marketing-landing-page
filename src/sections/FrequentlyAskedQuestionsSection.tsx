"use client";

import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import usePrimaryCallToAction, {
  type PrimaryCallToAction,
} from "@/hooks/usePrimaryCallToAction";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import { cn } from "@schemavaults/ui";
import { ChevronDown } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { useMemo } from "react";

const FAQ_HEADING_ID = "faq-heading" as const;

export interface FrequentlyAskedQuestion {
  id: string;
  question: string;
  answer: ReactNode;
}

export interface FrequentlyAskedQuestionsSectionProps {
  /** Override the default questions, e.g. once the docs site is published. */
  questions?: readonly FrequentlyAskedQuestion[];
}

/**
 * Objection handling.
 *
 * A visitor who is unsure about lock-in, hosting, or whether they will have to
 * write code leaves rather than asks, so answering those questions on the page
 * is usually worth more than another feature card.
 *
 * Built on <details>/<summary> rather than a JS accordion: every answer is in
 * the markup for crawlers, it is keyboard accessible and collapsible without
 * client JavaScript, and it costs no extra bundle.
 *
 * NOTE FOR MARKETING: every answer below restates a claim already made
 * elsewhere on this page. Re-check them against the product before public
 * launch, and link them to the docs site once it exists.
 */
export function FrequentlyAskedQuestionsSection({
  questions,
}: FrequentlyAskedQuestionsSectionProps = {}): ReactElement {
  const cta: PrimaryCallToAction = usePrimaryCallToAction();
  const emails = useOrgEmailAddresses();

  const defaultQuestions: readonly FrequentlyAskedQuestion[] = useMemo(
    () => [
      {
        id: "vs-database",
        question:
          "How is a vault different from a relational or graph database?",
        answer:
          "A vault is graph storage whose shape is declared up front. You keep the flexible relationships of a graph, but every record is checked against its schema before it lands — so you get the guarantees of a typed table without hand-writing a migration every time the shape changes.",
      },
      {
        id: "no-code",
        question: "Do I have to write code to use it?",
        answer:
          "No. Define a schema in the visual editor, or describe what you are trying to store to the agentic chatbot and let it build the schema for you. The TypeScript SDKs are there for the parts you would rather write yourself.",
      },
      {
        id: "hosting",
        question: "Can I keep the data in my own infrastructure?",
        answer:
          "Yes. Run vaults on our cloud for the quickest start, in-memory for fast local development, or inside your own datacenter or compute cluster. Enterprise plans add self-hosting and bring-your-own compute and models.",
      },
      {
        id: "agents",
        question: "How do AI agents read and write vault data?",
        answer:
          "Through Model Context Protocol (MCP), so an agent stores its memories and artifacts in the shape the schema declares instead of free-form text you have to parse back out later. Workflows and apps read the same schemas through the TypeScript SDKs.",
      },
      {
        id: "reuse",
        question: "Can one schema be shared across several apps?",
        answer:
          "That is what the schema registry is for: write a schema once and use the same data types in your frontend apps, backend services and workflows. Schemas nest inside other schemas, so a shared shape stays defined in exactly one place.",
      },
      {
        id: "availability",
        question: cta.waitlist
          ? "When can I start using SchemaVaults?"
          : "What does it cost to start?",
        answer: cta.waitlist ? (
          <>
            SchemaVaults is in private beta, so access is invite-only right
            now. Join the waitlist and we will email you the moment early
            access opens — waitlist members go first. If you already have an
            invite code, you can register today.
          </>
        ) : (
          <>
            Nothing. The Free plan covers 3 vaults and 1 GB of storage with no
            card required, and you can move up a plan whenever you outgrow it.
          </>
        ),
      },
      {
        id: "email",
        question: "What happens to my email address if I join the waitlist?",
        answer: (
          <>
            We use it to tell you when early access opens, and you can
            unsubscribe from any message we send. Anything else about your data
            or this site goes to{" "}
            <a
              className="text-primary underline underline-offset-2"
              href={`mailto:${emails.supportEmail}`}
            >
              {emails.supportEmail}
            </a>
            .
          </>
        ),
      },
    ],
    [cta.waitlist, emails.supportEmail],
  );

  const items: readonly FrequentlyAskedQuestion[] =
    questions ?? defaultQuestions;

  return (
    <section
      id={MarketingLandingPageSectionIds.FAQ_SECTION}
      aria-labelledby={FAQ_HEADING_ID}
      className={cn("w-full py-24", "flex justify-center items-start")}
    >
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2
              id={FAQ_HEADING_ID}
              className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
            >
              Questions, answered
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              The things teams ask us before they move their data somewhere
              new.
            </p>
          </div>

          <div className="divide-y rounded-xl border bg-card">
            {items.map((item: FrequentlyAskedQuestion) => (
              <details key={item.id} className="group/faq px-5">
                <summary
                  className={cn(
                    "flex cursor-pointer list-none items-center justify-between gap-4",
                    "py-5 text-left text-base font-medium",
                    "hover:text-primary",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    "[&::-webkit-details-marker]:hidden",
                  )}
                >
                  {item.question}
                  <ChevronDown
                    className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open/faq:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-5 pr-9 text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Still deciding?{" "}
            <a
              className="text-primary underline underline-offset-2"
              href={`mailto:${emails.salesEmail}`}
            >
              Ask us anything
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

export default FrequentlyAskedQuestionsSection;
