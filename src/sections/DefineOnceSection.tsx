"use client";

import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import { Badge, CodeBlock, cn } from "@schemavaults/ui";
import { ArrowRight, Boxes, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactElement } from "react";

/**
 * ⚠️ MAINTAINER NOTE — verify before shipping to production.
 *
 * These snippets exist because the primary audience for this page is
 * developers, and developers evaluate a data platform by looking at what the
 * code reads like, not at a feature grid. They are intentionally short and
 * illustrative.
 *
 * They are written against the *concepts* already described elsewhere on this
 * page (schema definitions + end-to-end typed consumption) rather than against
 * a verified SDK surface. Please check them against the real schema format and
 * the real TypeScript SDK and correct anything that does not match before this
 * goes live — an inaccurate snippet costs more credibility with this audience
 * than having no snippet at all.
 */
const schemaSnippet: string = `{
  "name": "SupportTicket",
  "fields": {
    "subject":  { "type": "string", "required": true },
    "severity": { "type": "enum", "values": ["low", "high", "urgent"] },
    "reporter": { "type": "ref", "schema": "Customer" },
    "summary":  { "type": "string", "maxLength": 280 }
  }
}`;

const consumerSnippet: string = `// The same shape, everywhere it is used.
import type { SupportTicket } from "@schemavaults/types";

// ✅ validated on write — a malformed ticket never lands in the vault
// ✅ typed on read — your app, your agent and your workflow agree
function triage(ticket: SupportTicket) {
  if (ticket.severity === "urgent") {
    return escalate(ticket.reporter);
  }
}`;

const outcomes: readonly {
  icon: typeof ShieldCheck;
  title: string;
  body: string;
}[] = [
  {
    icon: ShieldCheck,
    title: "Invalid data never lands",
    body: "Vaults reject writes that do not match the schema, so downstream code stops defending against shapes that cannot exist.",
  },
  {
    icon: Sparkles,
    title: "Agents stay on-shape",
    body: "AI agents read and write through the same schema over MCP, so their memories and output come back in the form you expected.",
  },
  {
    icon: Boxes,
    title: "One definition, every surface",
    body: "Frontend, backend, workflows and your CMS all consume the same schema. Change it once instead of in five places.",
  },
];

export function DefineOnceSection(): ReactElement {
  return (
    <section
      id={MarketingLandingPageSectionIds.DEFINE_ONCE_SECTION}
      className={cn(
        "w-full h-auto py-20 md:py-24 scroll-mt-20",
        "flex flex-col justify-start items-center",
        "bg-background",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 space-y-4">
          <Badge variant="outline">Define once, use everywhere</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-balance">
            Your data has a shape. Make everything agree on it.
          </h2>
          <p className="mx-auto max-w-[46rem] text-muted-foreground text-lg text-pretty">
            Most data bugs are shape bugs: a field that was supposed to be
            there, an enum that drifted, an agent that invented a key. Describe
            the shape once and every reader and writer is held to it.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch max-w-6xl mx-auto">
          <CodeBlock
            value={schemaSnippet}
            language="json"
            title="Define the schema"
            size="sm"
            className="w-full h-full"
          />
          <div
            className="flex items-center justify-center py-2 lg:py-0"
            aria-hidden="true"
          >
            <ArrowRight className="h-6 w-6 text-primary rotate-90 lg:rotate-0" />
          </div>
          <CodeBlock
            value={consumerSnippet}
            language="ts"
            title="Use it with confidence"
            size="sm"
            className="w-full h-full"
          />
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto mt-14">
          {outcomes.map(({ icon: Icon, title, body }) => (
            <div key={title} className="space-y-2">
              <div className="flex flex-row flex-nowrap items-center gap-2">
                <Icon className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <h3 className="font-semibold">{title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DefineOnceSection;
