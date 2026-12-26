"use client";

import { JoinMailingListSubmitFunctionContext } from "@/contexts/JoinMailingListSubmitFunctionContext";
import useDebug from "@/hooks/useDebug";
import usePrivateBeta from "@/hooks/usePrivateBeta";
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
  VisuallyHidden,
} from "@schemavaults/ui";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { ReactElement, useContext, useState, useTransition } from "react";
import { z } from "zod";

const joinMailingListForm = z
  .object({
    email: z
      .string()
      .min(1, "Enter your email address so we know where to send your invite.")
      .email("That does not look like an email address — check for a typo."),
  })
  .required({ email: true })
  .strict();

type JoinMailingListFormState = z.infer<typeof joinMailingListForm>;

export interface JoinMailingListFormProps {
  /** Label for the submit button. */
  submitLabel?: string;
}

export function JoinMailingListForm({
  submitLabel = "Join Mailing List",
}: JoinMailingListFormProps = {}): ReactElement {
  const debug: boolean = useDebug();
  const privateBeta: boolean = usePrivateBeta();
  const { toast } = useToast();
  const form = useForm<JoinMailingListFormState>({
    resolver: zodResolver(joinMailingListForm),
    mode: "onBlur",
    defaultValues: {
      email: "",
    },
  });
  const [submitting, startSubmitting] = useTransition();
  /**
   * A toast disappears; people who looked away are left unsure whether the
   * signup worked. Keep the confirmation in place next to the form.
   */
  const [joined, setJoined] = useState<boolean>(false);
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
        console.log(`[JoinMailingListForm] Successfully joined mailing list!`);
      }
      setJoined(true);
      form.reset();
      toast({
        title: "Successfully joined mailing list!",
        description: "Look forward to hearing from us soon!",
      });
    });
  }

  function onSubmitFailure(e: unknown): void {
    if (debug) {
      console.error("Failed to submit join mailing list form: ", e);
    }
    /**
     * Field-level messages render inline underneath the input, so there is no
     * need to also interrupt with a toast for a mistyped address.
     */
  }

  if (joined) {
    return (
      <div
        role="status"
        className={cn(
          "mx-auto flex max-w-md items-start gap-3 rounded-lg border px-4 py-3 text-left",
          "border-green-600/30 bg-green-50 dark:bg-green-950/40",
        )}
      >
        <Check
          className="mt-0.5 size-5 shrink-0 text-green-600 dark:text-green-400"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="text-sm font-medium">You&apos;re on the list.</p>
          <p className="text-sm text-muted-foreground">
            {privateBeta
              ? "Watch your inbox — we'll email you from schemavaults.com when your invite is ready."
              : "Watch your inbox — we'll email you from schemavaults.com when something worth knowing ships."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onSubmitFailure)}
        className={cn("mx-auto w-full max-w-md space-y-2")}
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex-1 text-left">
                <FormLabel>
                  <VisuallyHidden>Email address</VisuallyHidden>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@company.com"
                    disabled={submitting}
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
            className="sm:self-start"
          >
            {submitLabel}
            {submitting ? (
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            ) : (
              <ArrowRight className="ml-2 h-4 w-4" />
            )}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          {privateBeta
            ? "We only use your address to send your invite and occasional product news. Unsubscribe in one click."
            : "Occasional product news only — no drip sequence. Unsubscribe in one click."}
        </p>
      </form>
    </Form>
  );
}

export default JoinMailingListForm;
