"use client";

import { JoinMailingListSubmitFunctionContext } from "@/contexts/JoinMailingListSubmitFunctionContext";
import useDebug from "@/hooks/useDebug";
import useTrackEvent, { type TrackEvent } from "@/hooks/useTrackEvent";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  cn,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  useForm,
  useToast,
} from "@schemavaults/ui";
import { ArrowRight, CircleCheckBig, Loader2 } from "lucide-react";
import { ReactElement, useContext, useState, useTransition } from "react";
import { z } from "zod";

const joinMailingListForm = z
  .object({
    email: z
      .string()
      .min(1, { message: "Enter your email address." })
      .email({ message: "That does not look like an email address." }),
  })
  .required({ email: true })
  .strict();

type JoinMailingListFormState = z.infer<typeof joinMailingListForm>;

export interface JoinMailingListFormProps {
  /** Submit button copy. */
  submitLabel?: string;
  /** Which part of the page the form was submitted from, for analytics. */
  source?: string;
  /** Reassurance shown under the field. Pass null to hide it. */
  note?: string | null;
  className?: string;
}

const DEFAULT_NOTE =
  "One email when early access opens. No newsletter blasts." as const;

export function JoinMailingListForm({
  submitLabel = "Get early access",
  source = "call-to-action",
  note = DEFAULT_NOTE,
  className,
}: JoinMailingListFormProps): ReactElement {
  const debug: boolean = useDebug();
  const { toast } = useToast();
  const track: TrackEvent = useTrackEvent();
  const form = useForm<JoinMailingListFormState>({
    resolver: zodResolver(joinMailingListForm),
    defaultValues: {
      email: "",
    },
  });
  const [submitting, startSubmitting] = useTransition();
  const [joinedEmail, setJoinedEmail] = useState<string | null>(null);
  const joinMailingList = useContext(JoinMailingListSubmitFunctionContext);

  function onSubmit(values: JoinMailingListFormState): void {
    const email: string = values.email;
    if (debug) {
      console.log(
        `[JoinMailingListForm] onSubmit(values = ${JSON.stringify(values)})`,
      );
    }
    track("waitlist_submit", { source });

    startSubmitting(async (): Promise<void> => {
      try {
        await joinMailingList(email);
      } catch (e: unknown) {
        console.error("Failed to join mailing list: ", e);
        track("waitlist_failed", { source });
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
      track("waitlist_joined", { source });
      setJoinedEmail(email);
      form.reset();
      toast({
        title: "You're on the list!",
        description: "We'll email you as soon as early access opens.",
      });
    });
  }

  function onSubmitFailure(e: unknown): void {
    if (debug) {
      console.warn("Join mailing list form failed validation: ", e);
    }
    /**
     * The field itself now shows what is wrong (see FormMessage below), so a
     * toast would only repeat it.
     */
  }

  /**
   * Once the visitor is on the list, confirm it in place: a toast disappears,
   * and an untouched form invites a pointless second submission.
   */
  if (joinedEmail !== null) {
    return (
      <div
        role="status"
        className={cn(
          "flex flex-col items-center gap-2 rounded-lg border border-green-600/30 bg-green-50 px-4 py-4 text-center dark:border-green-500/30 dark:bg-green-950/40",
          className,
        )}
      >
        <p className="flex items-center gap-2 font-medium">
          <CircleCheckBig
            className="size-5 shrink-0 text-green-600 dark:text-green-400"
            aria-hidden="true"
          />
          You&apos;re on the list.
        </p>
        <p className="text-sm text-muted-foreground">
          We&apos;ll email{" "}
          <span className="font-medium text-foreground">{joinedEmail}</span> as
          soon as early access opens.
        </p>
        <button
          type="button"
          className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
          onClick={() => setJoinedEmail(null)}
        >
          Use a different email address
        </button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onSubmitFailure)}
        className={cn("flex w-full flex-col gap-2", className)}
      >
        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex-1 space-y-1 text-left">
                <FormLabel className="sr-only">Email address</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    disabled={submitting}
                    aria-describedby={note ? "join-mailing-list-note" : undefined}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            size="lg"
            type="submit"
            disabled={submitting}
            className="shrink-0"
          >
            {submitting ? "Joining…" : submitLabel}
            {submitting ? (
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            ) : (
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>
        {note ? (
          <p
            id="join-mailing-list-note"
            className="text-xs text-muted-foreground"
          >
            {note}
          </p>
        ) : null}
      </form>
    </Form>
  );
}

export default JoinMailingListForm;
