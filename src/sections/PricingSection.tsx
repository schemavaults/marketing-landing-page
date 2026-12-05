"use client";

import { Check } from "lucide-react";
import { Button } from "@schemavaults/ui";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@schemavaults/ui";
import { Badge } from "@schemavaults/ui";
import { useMemo } from "react";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import type { IOrganizationContactEmailAddressesContextType } from "@/contexts/OrganizationContactEmailAddressesContext";
import useRegisterPageHref from "@/hooks/useRegisterPageHref";
import usePrivateBeta from "@/hooks/usePrivateBeta";
import MarketingLandingPageSectionIds from "@/MarketingLandingPageSectionIds";

const plan_names = [
  "Free",
  "Personal",
  "Teams",
  "Enterprise",
] as const satisfies readonly string[];

type PlanName = (typeof plan_names)[number];

interface PricingPlan<N extends PlanName> {
  name: N;
  price: string;
  // Time period for price
  period?: string;
  description: string;
  popular?: boolean;
  /**
   * Name of the plan this one builds on. Rendered as "Everything in X, plus:"
   * so each card only has to list what it adds. Listing every lower tier's
   * features again (and every feature a tier does NOT have) made the cards
   * long walls of text and put a column of negative marks directly above the
   * sign-up button.
   */
  inherits?: PlanName;
  features: readonly string[];
  cta: string;
  ctaVariant: "outline" | "default";
  ctaLink?: string;
}

type PricingConfig = {
  [K in PlanName]: PricingPlan<K>;
};

export default function PricingSection() {
  const emails: IOrganizationContactEmailAddressesContextType =
    useOrgEmailAddresses();

  const registerHref: string = useRegisterPageHref();
  const privateBeta: boolean = usePrivateBeta();

  const waitlistHref = `#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`;

  // Easy configuration - adjust prices, limits, and features here
  const pricingConfig: PricingConfig = useMemo(() => {
    // During the private beta, self-serve checkout is not open yet, so every
    // paid-plan button pointing at the register page would be a dead end.
    // Send those visitors to the waitlist instead.
    const selfServeCta = (label: string) =>
      privateBeta
        ? { cta: "Join the waitlist", ctaLink: waitlistHref }
        : { cta: label, ctaLink: registerHref };

    return {
      Free: {
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Perfect for trying out SchemaVaults",
        popular: false,
        features: [
          "1 GB storage",
          "3 vaults",
          "5 schemas in global registry",
          "100 agent queries/month",
          "Community support",
        ],
        ctaVariant: "outline" as const,
        ...selfServeCta("Get Started Free"),
      },
      Personal: {
        name: "Personal",
        price: "$19",
        period: "per month",
        description: "For individual developers and small projects",
        popular: true,
        inherits: "Free",
        features: [
          "50 GB storage",
          "25 vaults",
          "100 schemas per vault",
          "5,000 agent queries/month",
          "API access",
          "Advanced analytics",
          "Email support",
        ],
        ctaVariant: "default" as const,
        ...selfServeCta("Start Personal Plan"),
      },
      Teams: {
        name: "Teams",
        price: "$79",
        period: "per month",
        description: "For growing teams and collaborative workflows",
        popular: false,
        inherits: "Personal",
        features: [
          "500 GB storage",
          "Unlimited vaults",
          "Unlimited schemas",
          "50,000 agent queries/month",
          "SSO authentication",
          "Custom integrations",
          "Priority support",
        ],
        ctaVariant: "default" as const,
        ...selfServeCta("Start Teams Plan"),
      },
      Enterprise: {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "For large organizations with custom needs",
        popular: false,
        inherits: "Teams",
        features: [
          "Unlimited storage",
          "Unlimited agent queries",
          "Self-hosting options",
          "Bring your own compute/models",
          "24/7 dedicated support",
          "Custom SLA",
        ],
        cta: "Contact Sales",
        ctaVariant: "outline" as const,
        ctaLink: `mailto:${emails.salesEmail satisfies string}`,
      },
    };
  }, [emails, registerHref, privateBeta, waitlistHref]);

  const pricingPlansList: readonly PricingPlan<PlanName>[] = useMemo(
    () => Object.values(pricingConfig),
    [pricingConfig],
  );

  return (
    <section
      id={MarketingLandingPageSectionIds.PRICING_SECTION}
      className="py-24 bg-gradient-to-b from-background to-muted/20"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Start free and scale as you grow. Every plan includes the schema
            editor, vault storage, and agent access.
          </p>
          {privateBeta && (
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto mt-4">
              SchemaVaults is in private beta. The plans below are what we
              intend to offer at general availability and may change before
              launch.
            </p>
          )}
        </div>

        {/* pt-6 reserves room for the "Most Popular" badge, which is absolutely
            positioned above the top edge of its card. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto pt-6 items-start">
          {pricingPlansList.map((plan: PricingPlan<PlanName>) => (
            <Card
              key={plan.name}
              className={`relative flex flex-col h-full ${
                plan.popular
                  ? "border-primary border-2 shadow-xl"
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground whitespace-nowrap">
                  Most Popular
                </Badge>
              )}

              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-sm min-h-[2.5rem]">
                  {plan.description}
                </CardDescription>
                <div className="mt-4 flex flex-row flex-wrap items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground text-sm">
                      /{plan.period}
                    </span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                {plan.inherits && (
                  <p className="text-sm font-medium mb-3">
                    Everything in {plan.inherits}, plus:
                  </p>
                )}
                <ul className="space-y-3">
                  {plan.features.map((feature: string) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className="h-5 w-5 text-green-500 shrink-0 mt-0.5"
                        aria-hidden
                      />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-6">
                {plan.ctaLink ? (
                  <Button variant={plan.ctaVariant} className="w-full" asChild>
                    <a href={plan.ctaLink}>{plan.cta}</a>
                  </Button>
                ) : (
                  <Button variant={plan.ctaVariant} className="w-full">
                    {plan.cta}
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-2">
            All plans include our core features and regular updates
          </p>
          <p className="text-sm text-muted-foreground">
            Need something custom?{" "}
            <a
              href={`mailto:${emails.salesEmail}`}
              className="text-primary hover:underline"
            >
              Contact our sales team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
