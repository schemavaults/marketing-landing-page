"use client";

import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import {
  Button,
  CodeBlock,
  cn,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@schemavaults/ui";
import { ArrowRight, Mail } from "lucide-react";
import type { ReactElement } from "react";

export interface CodeSample {
  /** Tab label. Keep it to one or two words so the tab list fits on mobile. */
  id: string;
  label: string;
  /** Short line explaining what the reader is looking at. */
  caption: string;
  /** Language label shown in the code block header, e.g. "ts". */
  language: string;
  /** File path shown in the code block header. */
  title: string;
  code: string;
}

/**
 * !! IMPORTANT FOR MAINTAINERS !!
 *
 * These snippets are the single highest-leverage piece of copy on a developer
 * landing page: they are what a technical evaluator reads before deciding
 * whether to sign up. They must therefore match the *shipping* SDK exactly.
 *
 * Verify every identifier below against the published `@schemavaults/*` SDK
 * before this section goes live, and update it whenever the SDK surface
 * changes. Alternatively, pass a verified `samples` array into
 * <SeeItInCodeSection samples={...} /> from the consuming app so the snippets
 * can be sourced from the SDK's own documentation tests.
 */
const defaultSamples: readonly CodeSample[] = [
  {
    id: "schema",
    label: "1. Define",
    caption:
      "Describe the shape of your data once. Compose schemas out of other schemas instead of copy-pasting type definitions between projects.",
    language: "ts",
    title: "schemas/invoice.ts",
    code: `import { z } from "zod";

export const Customer = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

// Schemas nest inside other schemas:
export const Invoice = z.object({
  customer: Customer,
  amount_cents: z.number().int().positive(),
  currency: z.enum(["usd", "eur"]),
  due_date: z.coerce.date(),
  paid: z.boolean().default(false),
});

export type Invoice = z.infer<typeof Invoice>;`,
  },
  {
    id: "store",
    label: "2. Store",
    caption:
      "Write to a vault and the schema is enforced for you. Bad data is rejected at the door, not three services later.",
    language: "ts",
    title: "app/create-invoice.ts",
    code: `import { Invoice } from "@/schemas/invoice";

// Reads and writes are validated against the vault's schema,
// so what comes back out is already the type you expect.
const invoice: Invoice = await vault.put("invoice", {
  customer: { name: "Ada Lovelace", email: "ada@example.com" },
  amount_cents: 24_900,
  currency: "usd",
  due_date: "2026-01-31",
});

const overdue: Invoice[] = await vault
  .query("invoice")
  .where({ paid: false })
  .before({ due_date: new Date() });`,
  },
  {
    id: "agents",
    label: "3. Give it to an agent",
    caption:
      "Expose the same vault to your AI agents over Model Context Protocol. The agent sees your schemas, so its output is structured — not a hopeful JSON string.",
    language: "json",
    title: "mcp.json",
    code: `{
  "mcpServers": {
    "schemavaults": {
      "url": "https://mcp.schemavaults.com",
      "headers": { "Authorization": "Bearer \${SCHEMAVAULTS_API_KEY}" }
    }
  }
}`,
  },
];

export interface SeeItInCodeSectionProps {
  samples?: readonly CodeSample[];
}

export function SeeItInCodeSection({
  samples = defaultSamples,
}: SeeItInCodeSectionProps): ReactElement {
  const privateBeta: boolean = usePrivateBeta();
  const registerHref: string = useRegisterPageHref();
  const emails = useOrgEmailAddresses();
  const firstSample: CodeSample | undefined = samples[0];

  if (!firstSample) {
    return <></>;
  }

  return (
    <section
      id={MarketingLandingPageSectionIds.SEE_IT_IN_CODE_SECTION}
      className={cn(
        "py-24",
        "w-full",
        "scroll-mt-16",
        "bg-background",
        "flex justify-center items-start",
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-10 md:mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Three steps from schema to shipped
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground text-lg">
            No code required — but if you want it, here is the whole workflow.
          </p>
        </div>

        <Tabs
          defaultValue={firstSample.id}
          className="max-w-4xl mx-auto w-full"
        >
          <TabsList className="w-full flex flex-row flex-wrap h-auto justify-center gap-1">
            {samples.map((sample: CodeSample) => (
              <TabsTrigger key={sample.id} value={sample.id}>
                {sample.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {samples.map((sample: CodeSample) => (
            <TabsContent
              key={sample.id}
              value={sample.id}
              className="mt-6 space-y-4"
            >
              <p className="text-muted-foreground text-center max-w-2xl mx-auto">
                {sample.caption}
              </p>
              <CodeBlock
                value={sample.code}
                language={sample.language}
                title={sample.title}
                showLineNumbers
                maxHeight="26rem"
              />
            </TabsContent>
          ))}
        </Tabs>

        <div
          className={cn(
            "mt-10 md:mt-12",
            "flex flex-col sm:flex-row gap-3 md:gap-4",
            "items-center justify-center",
          )}
        >
          {privateBeta ? (
            <Button size="lg" asChild>
              <a
                href={`#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`}
                className="flex flex-row flex-nowrap gap-2 items-center justify-center"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get early access
              </a>
            </Button>
          ) : (
            <Button size="lg" asChild>
              <a
                href={registerHref}
                className="flex flex-row flex-nowrap gap-2 items-center justify-center"
              >
                Start building free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          <Button size="lg" variant="outline" asChild>
            <a
              href={`mailto:${emails.salesEmail}?subject=${encodeURIComponent("Technical questions about SchemaVaults")}`}
              className="flex flex-row flex-nowrap gap-2 items-center justify-center"
            >
              Talk to an engineer
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default SeeItInCodeSection;
