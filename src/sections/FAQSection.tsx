"use client";

import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import { cn } from "@schemavaults/ui";
import { ChevronDown } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

interface FrequentlyAskedQuestion {
  id: string;
  question: string;
  answer: ReactNode;
}

/**
 * Objection handling. Every answer below restates a capability that is already
 * claimed elsewhere on this page — no new product promises are introduced here.
 */
export function FAQSection(): ReactElement {
  const privateBeta: boolean = usePrivateBeta();
  const emails = useOrgEmailAddresses();

  const questions: readonly FrequentlyAskedQuestion[] = [
    {
      id: "vs-database",
      question: "How is a vault different from a normal database?",
      answer:
        "A vault is a graph store with a schema attached to it. The schema" +
        " is a specification for the shape of the data a vault will accept," +
        " so invalid records are rejected on write rather than discovered" +
        " downstream. Because the underlying store is a graph rather than a" +
        " fixed set of tables, relationships and nested structures do not" +
        " require migrations or join tables to model.",
    },
    {
      id: "no-code",
      question: "Do I have to write code to use it?",
      answer:
        "No. You can build a schema in the visual schema editor, or describe" +
        " what you are trying to store to the agentic chatbot and have it" +
        " drafted for you. TypeScript SDKs are there if you would rather" +
        " define and consume schemas in code — the two paths produce the same" +
        " schema.",
    },
    {
      id: "hosting",
      question: "Where does my data live? Can I self-host?",
      answer:
        "Your choice. Run vaults on our cloud platform for the fastest" +
        " set-up, in-memory for fast local access, or inside your own" +
        " datacenter or compute cluster. Self-hosting and bring-your-own" +
        " compute are available on the Enterprise plan.",
    },
    {
      id: "agents",
      question: "How do AI agents work with my vaults?",
      answer:
        "Vaults are exposed over Model Context Protocol (MCP), so agents can" +
        " store memories and artifacts and read them back in the shape you" +
        " defined. The schema is what keeps agent output predictable instead" +
        " of free-form text you have to re-parse.",
    },
    {
      id: "reuse",
      question: "Can I share schemas across projects and teams?",
      answer:
        "Yes — that is the point. Publish a schema once and re-use the same" +
        " data types in your frontend apps, backend services, and workflows," +
        " and nest schemas inside other schemas instead of redefining shared" +
        " structures.",
    },
    {
      id: "migration",
      question: "What happens when my data model changes?",
      answer:
        "Schemas are versioned artifacts rather than ad-hoc table" +
        " definitions, so a change is made in one place and every consumer" +
        " picks up the new types. Reach out if you need help planning a" +
        " migration from an existing store.",
    },
    privateBeta
      ? {
          id: "access",
          question: "How do I get access during the private beta?",
          answer:
            "Join the launch waitlist with your email and we will send an" +
            " invite as capacity opens up. If someone has already given you" +
            " an invite code, you can register with it right now.",
        }
      : {
          id: "access",
          question: "How do I get started?",
          answer:
            "Create a free account — no setup fees, and no card required to" +
            " evaluate it on the Free plan.",
        },
    {
      id: "custom",
      question: "I need something that isn't listed. Who do I talk to?",
      answer: (
        <>
          Email{" "}
          <a
            href={`mailto:${emails.salesEmail}`}
            className="text-primary hover:underline"
          >
            {emails.salesEmail}
          </a>{" "}
          and tell us what you are building. Custom integrations, dedicated
          support, bring-your-own compute and custom SLAs are all available on
          the Enterprise plan.
        </>
      ),
    },
  ];

  return (
    <section
      id={MarketingLandingPageSectionIds.FAQ_SECTION}
      className={cn(
        "w-full py-20 md:py-24",
        "flex justify-center items-start",
        "bg-muted/30",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-10 md:mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Questions, answered
          </h2>
          <p className="mx-auto max-w-[640px] text-muted-foreground text-lg text-pretty">
            The things people ask us before they sign up.
          </p>
        </div>

        {/* Rendered as native <details> rather than a JS accordion: the
            answers are present in the initial HTML (so search engines index
            them and the section is usable before hydration), and open/close
            behaviour and keyboard support come from the browser. */}
        <div className="max-w-3xl mx-auto w-full divide-y divide-border rounded-lg border bg-background">
          {questions.map((faq: FrequentlyAskedQuestion) => (
            <details key={faq.id} name="landing-page-faq" className="group">
              <summary
                className={cn(
                  "flex flex-row flex-nowrap items-center justify-between gap-4",
                  "cursor-pointer list-none select-none",
                  "px-5 py-4 text-left text-base md:text-lg font-medium",
                  "hover:bg-muted/50 transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  "[&::-webkit-details-marker]:hidden",
                )}
              >
                {faq.question}
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "h-5 w-5 shrink-0 text-muted-foreground",
                    "transition-transform duration-200",
                    "[[open]_&]:rotate-180",
                  )}
                />
              </summary>
              <div className="px-5 pb-5 pt-0 text-muted-foreground text-base leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
