"use client";

import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  cn,
} from "@schemavaults/ui";
import type { ReactElement, ReactNode } from "react";
import { useMemo } from "react";

const SECTION_HEADING_ID = "faq-heading" as const;

interface FrequentlyAskedQuestion {
  readonly id: string;
  readonly question: string;
  readonly answer: ReactNode;
}

export function FrequentlyAskedQuestionsSection(): ReactElement {
  const privateBeta: boolean = usePrivateBeta();
  const emails = useOrgEmailAddresses();

  const questions: readonly FrequentlyAskedQuestion[] = useMemo(
    () => [
      {
        id: "vs-relational",
        question:
          "How is a vault different from a Postgres table or a document store?",
        answer:
          "A relational table pins you to columns you have to migrate every time the shape changes; a document store will accept anything you hand it, including the record that breaks production on Friday. A vault sits in between: the schema is enforced on write, but it describes a graph, so relationships are first-class edges instead of join tables, and schemas can nest inside other schemas.",
      },
      {
        id: "type-safety",
        question: "What does \"type-safe\" actually guarantee?",
        answer:
          "Two things. At build time, your TypeScript reflects the schema, so a renamed or mistyped field fails the compile instead of the request. At runtime, every write — from your code, your workflows or an AI agent — is validated against the schema before it lands, and invalid writes are rejected with the specific field and the expected type.",
      },
      {
        id: "self-host",
        question: "Can I keep the data in my own infrastructure?",
        answer:
          "Yes. The same vault runs on our cloud, in-memory for local development and tests, or in your own datacenter or compute cluster. Self-hosting is part of the Enterprise plan, and the schema and SDK surface do not change when you move between them.",
      },
      {
        id: "lock-in",
        question: "What happens to my data if I leave?",
        answer:
          "Schemas are plain, exportable definitions and your records export with them, so the shape of your data is not trapped in our format. If you self-host, the data never leaves your infrastructure in the first place.",
      },
      {
        id: "agents",
        question: "Do I have to use the AI features?",
        answer:
          "No. The assistant and the Model Context Protocol integration are there if you want agents reading and writing your data, but plenty of teams use SchemaVaults purely as a schema-enforced content store or as the typed layer in a data pipeline.",
      },
      {
        id: "getting-started",
        question: "How much work is it to get started?",
        answer:
          "Define one schema, create a vault, point something at it. You can do the whole first pass in the visual schema editor without writing code, then drop into the TypeScript SDK when you want it. You do not have to model your entire domain before you get value out of the first vault.",
      },
      {
        id: "availability",
        question: privateBeta
          ? "When can I actually use it?"
          : "Is SchemaVaults production ready?",
        answer: privateBeta ? (
          <>
            SchemaVaults is in private beta today and we are letting people in
            in batches. Join the waitlist below and we will email you when your
            invite is ready — that is the only thing we will use your address
            for. If you have a launch date you are working toward, tell{" "}
            <a
              href={`mailto:${emails.salesEmail}`}
              className="text-primary underline underline-offset-4"
            >
              {emails.salesEmail}
            </a>{" "}
            and we will try to fit your timeline.
          </>
        ) : (
          <>
            Yes — you can start on the free tier today, and move to a paid plan
            or to self-hosting whenever you outgrow it. For questions about
            SLAs, compliance or dedicated support, reach{" "}
            <a
              href={`mailto:${emails.salesEmail}`}
              className="text-primary underline underline-offset-4"
            >
              {emails.salesEmail}
            </a>
            .
          </>
        ),
      },
      {
        id: "pricing-questions",
        question: "What counts as an agent query?",
        answer:
          "Any read or write that reaches a vault through the API, the SDKs or an MCP client counts once. Traversing edges inside a single request is part of that request, not a query per hop, so modelling your data as a graph does not cost you more than flattening it would.",
      },
    ],
    [privateBeta, emails.salesEmail],
  );

  return (
    <section
      id={MarketingLandingPageSectionIds.FAQ_SECTION}
      aria-labelledby={SECTION_HEADING_ID}
      className={cn(
        "w-full py-24 scroll-mt-16",
        "bg-muted/50",
        "flex justify-center items-start",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center space-y-4">
          <h2
            id={SECTION_HEADING_ID}
            className="text-balance text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
          >
            Questions worth asking first
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            The things teams want settled before they put data somewhere new.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          variant="bordered"
          className="mx-auto max-w-3xl"
        >
          {questions.map((faq: FrequentlyAskedQuestion) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="text-left text-base font-semibold sm:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-pretty text-base leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Still unsure whether it fits what you are building?{" "}
          <a
            href={`mailto:${emails.salesEmail}`}
            className="text-primary hover:underline"
          >
            Ask us directly
          </a>
          {" — a real person answers."}
        </p>
      </div>
    </section>
  );
}

export default FrequentlyAskedQuestionsSection;
