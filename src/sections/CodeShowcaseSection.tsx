"use client";

import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import {
  CodeBlock,
  cn,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Wordmark,
} from "@schemavaults/ui";
import type { ReactElement } from "react";

export interface CodeShowcaseExample {
  id: string;
  /** Short label shown on the tab trigger. */
  label: string;
  /** One line explaining what the snippet proves. */
  caption: string;
  /** Language label rendered in the code block header. */
  language: string;
  /** Filename-style title rendered in the code block header. */
  title: string;
  code: string;
}

export interface CodeShowcaseSectionProps {
  examples?: readonly CodeShowcaseExample[];
  heading?: string;
  subheading?: string;
}

/**
 * NOTE FOR MAINTAINERS
 * --------------------
 * These snippets are illustrative. They are written to communicate the shape of
 * the developer experience (define once -> validate on write -> read typed ->
 * hand to an agent), not to document a frozen API. Confirm the identifiers
 * against the published TypeScript SDK before treating them as documentation,
 * and override them via the `examples` prop if the SDK surface differs.
 */
const defaultExamples: readonly CodeShowcaseExample[] = [
  {
    id: "define",
    label: "1. Define",
    caption:
      "Describe the shape of your data once. Compose and nest schemas instead of copying field definitions between projects.",
    language: "ts",
    title: "schemas/customer.ts",
    code: `import { schema, t } from "@schemavaults/sdk";

export const Address = schema("Address", {
  line1:   t.string(),
  city:    t.string(),
  country: t.string().length(2),
});

// Schemas compose: reuse Address anywhere it belongs.
export const Customer = schema("Customer", {
  email:     t.string().email(),
  plan:      t.enum(["free", "personal", "teams"]),
  billingTo: t.ref(Address),
  createdAt: t.datetime(),
});`,
  },
  {
    id: "store",
    label: "2. Store",
    caption:
      "Writes are checked against the schema before they land. Bad data is rejected at the edge instead of discovered three systems later.",
    language: "ts",
    title: "app/signup.ts",
    code: `import { vault } from "@schemavaults/sdk";
import { Customer } from "./schemas/customer";

const customers = vault("customers").of(Customer);

// Rejected before it is written if a field is missing or malformed.
await customers.put({
  email: "ada@example.com",
  plan: "personal",
  billingTo: { line1: "1 Analytical Way", city: "London", country: "GB" },
  createdAt: new Date().toISOString(),
});`,
  },
  {
    id: "read",
    label: "3. Read anywhere",
    caption:
      "The same schema generates the types your frontend, backend, and pipelines use — so every stage already knows the shape it is holding.",
    language: "ts",
    title: "app/dashboard.tsx",
    code: `import { vault } from "@schemavaults/sdk";
import { Customer } from "./schemas/customer";

const customers = vault("customers").of(Customer);

const record = await customers.get("ada@example.com");

// Fully typed end-to-end — no casts, no guessing, no drift.
record.billingTo.city;   // string
record.plan;             // "free" | "personal" | "teams"
record.billingTo.postal; // ✗ caught at compile time`,
  },
  {
    id: "agents",
    label: "4. Give it to an agent",
    caption:
      "Expose a vault over Model Context Protocol and your agents read and write the same validated structures your apps do.",
    language: "json",
    title: "mcp.json",
    code: `{
  "mcpServers": {
    "schemavaults": {
      "command": "npx",
      "args": ["-y", "@schemavaults/mcp"],
      "env": {
        "SCHEMAVAULTS_API_KEY": "sv_live_...",
        "SCHEMAVAULTS_VAULT": "customers"
      }
    }
  }
}`,
  },
];

export function CodeShowcaseSection({
  examples = defaultExamples,
  heading = "Write the schema once. Everything else inherits it.",
  subheading,
}: CodeShowcaseSectionProps): ReactElement {
  const firstExample: CodeShowcaseExample | undefined = examples[0];

  return (
    <section
      id={MarketingLandingPageSectionIds.CODE_SHOWCASE_SECTION}
      className={cn(
        "w-full py-20 md:py-24",
        "flex justify-center items-start",
        "bg-background",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-10 md:mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-balance">
            {heading}
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground text-lg text-pretty">
            {subheading ?? (
              <>
                Prefer code to clicking? <Wordmark /> ships TypeScript SDKs, so
                the schema you design in the editor is the same type your app
                compiles against.
              </>
            )}
          </p>
        </div>

        {firstExample && (
          <Tabs
            defaultValue={firstExample.id}
            className="max-w-4xl mx-auto w-full"
          >
            <TabsList className="flex flex-wrap h-auto w-full justify-center gap-1">
              {examples.map((example: CodeShowcaseExample) => (
                <TabsTrigger
                  key={example.id}
                  value={example.id}
                  className="flex-1 min-w-[8rem]"
                >
                  {example.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {examples.map((example: CodeShowcaseExample) => (
              <TabsContent
                key={example.id}
                value={example.id}
                className="mt-6 space-y-4"
              >
                <p className="text-muted-foreground text-sm md:text-base text-center max-w-2xl mx-auto text-pretty">
                  {example.caption}
                </p>
                <CodeBlock
                  value={example.code}
                  language={example.language}
                  title={example.title}
                  showLineNumbers
                  maxHeight="24rem"
                  className="shadow-lg"
                />
              </TabsContent>
            ))}
          </Tabs>
        )}
      </div>
    </section>
  );
}

export default CodeShowcaseSection;
