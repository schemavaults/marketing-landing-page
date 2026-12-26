"use client";

import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import {
  CodeBlock,
  cn,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@schemavaults/ui";
import { FileJson2, ShieldX, SquareCode, type LucideIcon } from "lucide-react";
import type { ReactElement } from "react";

const SECTION_HEADING_ID = "in-code-heading" as const;

/**
 * NOTE FOR MAINTAINERS: the snippets below are illustrative of the *shape* of
 * the workflow (schema in, typed data out, invalid writes rejected). Before
 * general availability, reconcile the identifiers with the real
 * `@schemavaults/*` SDK surface so that anyone who copies them gets working
 * code.
 */

interface CodeExample {
  readonly id: string;
  readonly tab: string;
  readonly Icon: LucideIcon;
  readonly caption: string;
  readonly language: string;
  readonly title: string;
  readonly code: string;
}

const EXAMPLES: readonly CodeExample[] = [
  {
    id: "schema",
    tab: "1. Define",
    Icon: FileJson2,
    caption:
      "Describe the shape once, in the visual editor or by telling the assistant what you are storing. This is what it saves.",
    language: "json",
    title: "customer.schema.json",
    code: [
      "{",
      '  "name": "Customer",',
      '  "fields": {',
      '    "email":      { "type": "string", "format": "email" },',
      '    "plan":       { "type": "enum", "values": ["free", "personal", "teams"] },',
      '    "seats":      { "type": "integer", "minimum": 1 },',
      '    "signed_up":  { "type": "datetime" }',
      "  },",
      '  "edges": {',
      '    "invoices": { "type": "edge", "to": "Invoice", "cardinality": "many" }',
      "  }",
      "}",
    ].join("\n"),
  },
  {
    id: "typescript",
    tab: "2. Read & write",
    Icon: SquareCode,
    caption:
      "Your vault hands back the type you defined — no hand-written interfaces to drift out of sync, no casting, no guessing in code review.",
    language: "ts",
    title: "app/billing.ts",
    code: [
      'import { vault } from "@schemavaults/client";',
      'import type { Customer } from "./vaults/crm.types";',
      "",
      "// `Customer` is generated from the schema above.",
      "const customer: Customer = await vault(\"crm\").get(\"Customer\", id);",
      "",
      "customer.seats + 1;   // number — checked at compile time",
      'customer.plan;        // "free" | "personal" | "teams"',
      "customer.sests;       // ✗ caught by tsc, not by a 3am page",
      "",
      "// Traverse the graph without a join table.",
      'const unpaid = await vault("crm")',
      '  .get("Customer", id)',
      '  .edge("invoices")',
      '  .where({ status: "unpaid" });',
    ].join("\n"),
  },
  {
    id: "agent",
    tab: "3. Let agents write",
    Icon: ShieldX,
    caption:
      "Agents reach your vault over MCP. A write that does not match the schema is refused at the boundary, with a reason the agent can act on — so bad data never lands.",
    language: "jsonc",
    title: "mcp — vault.create(\"Customer\")",
    code: [
      "// The agent proposes a record:",
      '{ "email": "not-an-email", "plan": "entrprise", "seats": 0 }',
      "",
      "// The vault refuses it, and says exactly why:",
      "{",
      '  "accepted": false,',
      '  "errors": [',
      '    { "field": "email", "expected": "string<email>" },',
      '    { "field": "plan",  "expected": "free | personal | teams" },',
      '    { "field": "seats", "expected": "integer >= 1" }',
      "  ]",
      "}",
    ].join("\n"),
  },
];

export function SchemaToTypedDataSection(): ReactElement {
  return (
    <section
      id={MarketingLandingPageSectionIds.IN_CODE_SECTION}
      aria-labelledby={SECTION_HEADING_ID}
      className={cn(
        "w-full py-24 scroll-mt-16",
        "bg-background",
        "flex justify-center items-start",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center space-y-4">
          <h2
            id={SECTION_HEADING_ID}
            className="text-balance text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
          >
            One schema. Every consumer agrees.
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            The same definition types your frontend, your backend, your
            workflows and your agents. Here is what that looks like end to end.
          </p>
        </div>

        <Tabs defaultValue={EXAMPLES[0]!.id} className="mx-auto max-w-4xl">
          <TabsList className="mx-auto mb-6 flex w-full flex-wrap justify-center">
            {EXAMPLES.map((example: CodeExample) => (
              <TabsTrigger
                key={example.id}
                value={example.id}
                className="gap-2"
              >
                <example.Icon className="size-4" aria-hidden="true" />
                {example.tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {EXAMPLES.map((example: CodeExample) => (
            <TabsContent
              key={example.id}
              value={example.id}
              className="space-y-4"
            >
              <p className="mx-auto max-w-2xl text-pretty text-center text-sm text-muted-foreground sm:text-base">
                {example.caption}
              </p>
              <CodeBlock
                value={example.code}
                language={example.language}
                title={example.title}
                size="sm"
                wrap
                maxHeight="24rem"
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

export default SchemaToTypedDataSection;
