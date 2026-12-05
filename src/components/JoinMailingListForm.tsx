"use client";

import { JoinMailingListSubmitFunctionContext } from "@/contexts/JoinMailingListSubmitFunctionContext";
import useDebug from "@/hooks/useDebug";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  cn,
  Form,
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

export function JoinMailingListForm(): ReactElement {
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

  const emailError: string | undefined = form.formState.errors.email?.message;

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
      // Confirm inline as well as via the toast: a toast disappears, and a
      // visitor who misses it has no way to tell whether the submit worked and
      // will often submit again.
      setJoined(true);
      form.reset();
      toast({
        title: "You're on the list!",
        description: "Look forward to hearing from us soon!",
      });
    });
  }

  function onSubmitFailure(e: unknown): void {
    if (debug) {
      console.error("Failed to submit join mailing list form: ", e);
    }
  }

  if (joined) {
    return (
      <div
        role="status"
        className={cn(
          "max-w-md mx-auto w-full",
          "flex flex-row flex-nowrap gap-3 items-center justify-center",
          "rounded-lg border border-green-500/40 bg-green-500/10",
          "px-4 py-3 text-sm",
        )}
      >
        <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" aria-hidden />
        <span>
          You&apos;re on the list. We&apos;ll be in touch at the address you
          gave us.
        </span>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onSubmitFailure)}
        className={cn("max-w-md mx-auto w-full space-y-2")}
        noValidate
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            className="flex-1"
            {...form.register("email")}
            type="email"
            autoComplete="email"
            aria-label="Email address"
            aria-invalid={emailError ? true : undefined}
            placeholder="you@company.com"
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
        {/* Inline, persistent validation feedback. Previously the only signal
            for a bad address was a toast that vanished after a few seconds. */}
        {emailError && (
          <p className="text-sm text-destructive text-left" role="alert">
            {emailError}
          </p>
        )}
        <p className="text-xs text-muted-foreground text-left">
          We only use your address to tell you about SchemaVaults. Unsubscribe
          any time.
        </p>
      </form>
    </Form>
  );
}

export default JoinMailingListForm;
