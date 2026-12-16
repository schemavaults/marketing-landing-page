"use client";

import { JoinMailingListSubmitFunctionContext } from "@/contexts/JoinMailingListSubmitFunctionContext";
import useDebug from "@/hooks/useDebug";
import useOrgEmailAddresses from "@/hooks/useOrgEmailAddresses";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  cn,
  Form,
  FormControl,
  Input,
  useForm,
  useToast,
} from "@schemavaults/ui";
import { ArrowRight, Loader2 } from "lucide-react";
import { ReactElement, useContext, useId, useTransition } from "react";
import { z } from "zod";

const joinMailingListForm = z
  .object({
    email: z.string().email(),
  })
  .required({ email: true })
  .strict();

type JoinMailingListFormState = z.infer<typeof joinMailingListForm>;

export interface JoinMailingListFormProps {
  /** Link to the privacy policy, once it is published. */
  privacyPolicyHref?: string;
}

/**
 * Waitlist sign-up. Submitting the form is the opt-in (there is no checkbox,
 * and never a pre-checked one), so the consent wording below the field says
 * who will email, why, how to reach us and that they can unsubscribe. The
 * mail server then sends a confirmation link (double opt-in) before any
 * subscription starts.
 */
export function JoinMailingListForm({
  privacyPolicyHref,
}: JoinMailingListFormProps = {}): ReactElement {
  const debug: boolean = useDebug();
  const emails = useOrgEmailAddresses();
  const consentDescriptionId: string = useId();
  const { toast } = useToast();
  const form = useForm<JoinMailingListFormState>({
    resolver: zodResolver(joinMailingListForm),
    defaultValues: {
      email: "",
    },
  });
  const [submitting, startSubmitting] = useTransition();
  const joinMailingList = useContext(JoinMailingListSubmitFunctionContext);

  function onSubmit(values: JoinMailingListFormState): void {
    const email: string = values.email;
    if (debug) {
      console.log(
        `[JoinMailingListForm] onSubmit(values = ${JSON.stringify(values)})`,
      );
    }

    startSubmitting(async (): Promise<void> => {
      try {
        await joinMailingList(email);
      } catch (e: unknown) {
        console.error("Failed to join mailing list: ", e);
        toast({
          variant: "destructive",
          title: "Failed to join mailing list!",
          description:
            e instanceof Error ? e.message : "An unknown error has occurred!",
        });
        return;
      }

      if (debug) {
        console.log(
          `[JoinMailingListForm] Join request accepted; awaiting email confirmation.`,
        );
      }
      toast({
        title: "Check your inbox",
        description:
          "Click the link in the email we just sent to confirm your subscription.",
      });
    });
  }

  function onSubmitFailure(e: unknown): void {
    console.error("Failed to submit join mailing list form: ", e);
    toast({
      variant: "destructive",
      title: "Failed to submit form to join mailing list!",
      description: "Double-check your form inputs!",
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onSubmitFailure)}
        aria-describedby={consentDescriptionId}
        className={cn("flex flex-col gap-3 max-w-md mx-auto")}
      >
        <div className={cn("flex flex-col sm:flex-row gap-4")}>
          <Input
            className="flex-1"
            {...form.register("email")}
            type="email"
            placeholder="Enter your email"
            aria-label="Email address"
            aria-describedby={consentDescriptionId}
            disabled={submitting}
          />
          <Button size="lg" type="submit" disabled={submitting}>
            Join Mailing List
            {submitting ? (
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            ) : (
              <ArrowRight className="ml-2 h-4 w-4" />
            )}
          </Button>
        </div>
        <p
          id={consentDescriptionId}
          data-testid="join-mailing-list-consent"
          className="text-xs text-muted-foreground"
        >
          By joining, you agree that SchemaVaults may email you about early
          access and product news. We&apos;ll send an email to confirm first,
          and you can unsubscribe at any time. Questions? Email{" "}
          <a
            href={`mailto:${emails.supportEmail}`}
            className="underline hover:text-foreground"
          >
            {emails.supportEmail}
          </a>
          .
          {privacyPolicyHref ? (
            <>
              {" "}
              <a
                href={privacyPolicyHref}
                className="underline hover:text-foreground"
              >
                Privacy policy
              </a>
            </>
          ) : null}
        </p>
      </form>
    </Form>
  );
}

export default JoinMailingListForm;
