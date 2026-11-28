"use client";

import { JoinMailingListSubmitFunctionContext } from "@/contexts/JoinMailingListSubmitFunctionContext";
import useDebug from "@/hooks/useDebug";
import trackEvent from "@/lib/analytics";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  cn,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Input,
  useForm,
  useToast,
} from "@schemavaults/ui";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { ReactElement, useContext, useState, useTransition } from "react";
import { z } from "zod";

const joinMailingListForm = z
  .object({
    email: z.string().email("Enter a valid email address"),
  })
  .required({ email: true })
  .strict();

type JoinMailingListFormState = z.infer<typeof joinMailingListForm>;

export interface JoinMailingListFormProps {
  /**
   * Where on the page this form instance lives. Reported to analytics so the
   * hero form and the footer form can be compared against each other.
   */
  location?: string;
  /** Label for the submit button. */
  submitLabel?: string;
  /** Reassurance text rendered under the form. Pass `null` to hide it. */
  reassurance?: string | null;
  className?: string;
}

const defaultReassurance: string =
  "One email when early access opens. No spam, unsubscribe any time.";

export function JoinMailingListForm({
  location = "call-to-action",
  submitLabel = "Join the waitlist",
  reassurance = defaultReassurance,
  className,
}: JoinMailingListFormProps): ReactElement {
  const debug: boolean = useDebug();
  const { toast } = useToast();
  const form = useForm<JoinMailingListFormState>({
    resolver: zodResolver(joinMailingListForm),
    defaultValues: {
      email: "",
    },
  });
  const [submitting, startSubmitting] = useTransition();
  const [joined, setJoined] = useState<boolean>(false);
  const joinMailingList = useContext(JoinMailingListSubmitFunctionContext);

  function onSubmit(values: JoinMailingListFormState): void {
    const email: string = values.email;
    if (debug) {
      console.log(
        `[JoinMailingListForm] onSubmit(values = ${JSON.stringify(values)})`,
      );
    }
    trackEvent("waitlist_submit", { location });

    startSubmitting(async (): Promise<void> => {
      try {
        await joinMailingList(email);
      } catch (e: unknown) {
        console.error("Failed to join mailing list: ", e);
        trackEvent("waitlist_error", { location });
        toast({
          variant: "destructive",
          title: "Failed to join mailing list!",
          description:
            e instanceof Error ? e.message : "An unknown error has occurred!",
        });
        return;
      }

      if (debug) {
        console.log(`[JoinMailingListForm] Successfully joined mailing list!`);
      }
      trackEvent("waitlist_success", { location });
      setJoined(true);
      toast({
        title: "You're on the list!",
        description: "We'll email you as soon as early access opens up.",
      });
    });
  }

  function onSubmitFailure(e: unknown): void {
    /* A typo in an email field is not an application error; the inline
       <FormMessage /> already tells the visitor what to fix. */
    if (debug) {
      console.warn("[JoinMailingListForm] validation failed: ", e);
    }
    trackEvent("waitlist_error", { location, label: "validation" });
  }

  /**
   * A persistent success state matters more than a toast here: the toast
   * disappears, and a visitor who is unsure whether the submission worked
   * will either submit again or leave.
   */
  if (joined) {
    return (
      <div
        className={cn(
          "mx-auto w-full max-w-md",
          "flex flex-row flex-nowrap items-start gap-3",
          "rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-left",
          className,
        )}
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
        <div className="space-y-1">
          <p className="text-sm font-semibold">You&apos;re on the list.</p>
          <p className="text-sm text-muted-foreground">
            We&apos;ll email you the moment early access opens. Keep an eye on
            your inbox.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("mx-auto w-full max-w-md", className)}>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, onSubmitFailure)}
          /* Native constraint validation on type="email" silently blocks
             submit, so react-hook-form never runs and the inline message
             below never renders. Let zod own validation instead. */
          noValidate
          className={cn("flex flex-col gap-2")}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex-1 text-left">
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      aria-label="Email address"
                      placeholder="you@company.com"
                      disabled={submitting}
                    />
                  </FormControl>
                  {/* Inline, field-level errors: a destructive toast alone
                      does not tell the visitor which input to fix. */}
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button size="lg" type="submit" disabled={submitting}>
              {submitLabel}
              {submitting ? (
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              ) : (
                <ArrowRight className="ml-2 h-4 w-4" />
              )}
            </Button>
          </div>
          {reassurance ? (
            <p className="text-xs text-muted-foreground sm:text-center">
              {reassurance}
            </p>
          ) : null}
        </form>
      </Form>
    </div>
  );
}

export default JoinMailingListForm;
