"use client";

import type { ReactElement } from "react";
import { Button } from "@schemavaults/ui";

export interface AnalyticsConsentBannerProps {
  onAccept: () => void;
  onDecline: () => void;
  /** Link to the cookie policy, once it is published. */
  cookiePolicyHref?: string;
}

/**
 * Asks the visitor whether they allow Google Analytics. Accepting and
 * declining are equally easy, and nothing loads until they accept.
 */
export function AnalyticsConsentBanner({
  onAccept,
  onDecline,
  cookiePolicyHref,
}: AnalyticsConsentBannerProps): ReactElement {
  return (
    <section
      role="region"
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-description"
      data-testid="analytics-consent-banner"
      className="fixed inset-x-0 bottom-0 z-50 p-4"
    >
      <div className="mx-auto max-w-3xl rounded-lg border bg-background p-4 shadow-lg md:p-6">
        <h2 id="analytics-consent-title" className="text-sm font-semibold">
          Allow analytics cookies?
        </h2>
        <p
          id="analytics-consent-description"
          className="mt-2 text-sm text-muted-foreground"
        >
          We&apos;d like to use Google Analytics to count visits and see which
          pages are useful. It sets cookies and sends details of your visit,
          such as the pages you view and your approximate location and device,
          to Google. Analytics stays off unless you allow it, and you can change
          your mind any time from &quot;Cookie settings&quot; at the bottom of
          the page.
          {cookiePolicyHref ? (
            <>
              {" "}
              <a href={cookiePolicyHref} className="underline hover:text-foreground">
                Cookie policy
              </a>
            </>
          ) : null}
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={onDecline}
            data-testid="analytics-consent-decline"
          >
            Decline
          </Button>
          <Button onClick={onAccept} data-testid="analytics-consent-accept">
            Allow analytics
          </Button>
        </div>
      </div>
    </section>
  );
}

export default AnalyticsConsentBanner;
