"use client";

import { Check, Mail, X } from "lucide-react";
import { Button, cn } from "@schemavaults/ui";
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
  features: readonly {
    name: string;
    included: boolean;
  }[];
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

  /**
   * While registration requires an invite code, "Start Personal Plan" is a
   * dead end for a cold visitor: they land on a page they cannot complete.
   * During the private beta every self-serve CTA therefore routes to the
   * waitlist instead, which is the one action that is actually available.
   */
  const selfServeCta = useMemo(
    () =>
      privateBeta
        ? {
            href: `#${MarketingLandingPageSectionIds.CALL_TO_ACTION_SECTION}`,
            label: "Join the waitlist",
          }
        : undefined,
    [privateBeta],
  );

  // Easy configuration - adjust prices, limits, and features here
  const pricingConfig: PricingConfig = useMemo(() => {
    return {
      Free: {
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Perfect for trying out SchemaVaults",
        popular: false,
        features: [
          { name: "1 GB storage", included: true },
          { name: "3 vaults", included: true },
          { name: "5 schemas in global registry", included: true },
          { name: "100 agent queries/month", included: true },
          { name: "Community support", included: true },
          { name: "API access", included: false },
          { name: "Advanced analytics", included: false },
          { name: "Priority support", included: false },
          { name: "Custom integrations", included: false },
          { name: "SSO authentication", included: false },
        ],
        cta: selfServeCta?.label ?? "Get Started Free",
        ctaVariant: "outline" as const,
        ctaLink: selfServeCta?.href ?? registerHref,
      },
      Personal: {
        name: "Personal",
        price: "$19",
        period: "per month",
        description: "For individual developers and small projects",
        popular: true,
        features: [
          { name: "50 GB storage", included: true },
          { name: "25 vaults", included: true },
          { name: "100 schemas per vault", included: true },
          { name: "5,000 agent queries/month", included: true },
          { name: "Email support", included: true },
          { name: "API access", included: true },
          { name: "Advanced analytics", included: true },
          { name: "Priority support", included: false },
          { name: "Custom integrations", included: false },
          { name: "SSO authentication", included: false },
        ],
        cta: selfServeCta?.label ?? "Start Personal Plan",
        ctaVariant: "default" as const,
        ctaLink: selfServeCta?.href ?? registerHref,
      },
      Teams: {
        name: "Teams",
        price: "$79",
        period: "per month",
        description: "For growing teams and collaborative workflows",
        popular: false,
        features: [
          { name: "500 GB storage", included: true },
          { name: "Unlimited vaults", included: true },
          { name: "Unlimited schemas", included: true },
          { name: "50,000 agent queries/month", included: true },
          { name: "Priority support", included: true },
          { name: "API access", included: true },
          { name: "Advanced analytics", included: true },
          { name: "Custom integrations", included: true },
          { name: "SSO authentication", included: true },
        ],
        cta: selfServeCta?.label ?? "Start Teams Plan",
        ctaVariant: "default" as const,
        ctaLink: selfServeCta?.href ?? registerHref,
      },
      Enterprise: {
        name: "Enterprise",
        price: "Contact Sales",
        period: "",
        description: "For large organizations with custom needs",
        popular: false,
        features: [
          { name: "Unlimited storage", included: true },
          { name: "Unlimited vaults", included: true },
          { name: "Unlimited schemas", included: true },
          { name: "Unlimited agent queries", included: true },
          { name: "24/7 dedicated support", included: true },
          { name: "API access", included: true },
          { name: "Advanced analytics", included: true },
          { name: "Custom integrations", included: true },
          { name: "SSO authentication", included: true },
          { name: "Self-hosting options", included: true },
          { name: "Bring your own compute/models", included: true },
          { name: "Custom SLA", included: true },
        ],
        cta: "Contact Sales",
        ctaVariant: "outline" as const,
        ctaLink: `mailto:${emails.salesEmail satisfies string}?subject=${encodeURIComponent(
          "SchemaVaults Enterprise enquiry",
        )}`,
      },
    };
  }, [emails, registerHref, selfServeCta]);

  const pricingPlansList: readonly PricingPlan<PlanName>[] = useMemo(
    () => Object.values(pricingConfig),
    [pricingConfig],
  );

  return (
    <section
      id={MarketingLandingPageSectionIds.PRICING_SECTION}
      className={cn(
        "py-24 bg-gradient-to-b from-background to-muted/20",
        "scroll-mt-16",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 flex flex-col items-center gap-4">
          {privateBeta && (
            <Badge
              variant="outline"
              className="text-xs md:text-sm font-medium"
            >
              Pricing at launch — beta access is free
            </Badge>
          )}
          <h2 className="text-4xl font-bold tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {privateBeta
              ? "No charges during the private beta, and the free tier is permanent. Here is what plans will look like when we launch."
              : "Choose the perfect plan for your needs. Start free and scale as you grow."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {pricingPlansList.map((plan: PricingPlan<PlanName>) => (
            <Card
              key={plan.name}
              className={`relative flex flex-col ${
                plan.popular
                  ? "border-primary shadow-lg scale-105"
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-sm">
                  {plan.description}
                </CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground ml-1">
                      /{plan.period}
                    </span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm ${feature.included ? "text-foreground" : "text-muted-foreground"}`}
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-8">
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

        <div className="text-center mt-16 flex flex-col items-center gap-4">
          {/* Risk reversal: name the things a prospect is quietly worried
              about before they have to ask. */}
          <ul className="flex flex-row flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {[
              "No credit card to start",
              "Cancel or downgrade anytime",
              "Your schemas are portable — self-host whenever you want",
            ].map((reassurance: string) => (
              <li
                key={reassurance}
                className="flex flex-row flex-nowrap items-center gap-1.5"
              >
                <Check
                  className="h-4 w-4 text-green-600 dark:text-green-500 shrink-0"
                  aria-hidden="true"
                />
                {reassurance}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground">
            All plans include our core features and regular updates.
          </p>
          <Button variant="outline" asChild>
            <a
              href={`mailto:${emails.salesEmail}?subject=${encodeURIComponent(
                "Custom SchemaVaults plan enquiry",
              )}`}
              className="flex flex-row flex-nowrap gap-2 items-center justify-center"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Need something custom? Talk to sales
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
