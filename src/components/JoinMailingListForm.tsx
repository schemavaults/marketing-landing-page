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
    email: z.string().email("Enter a valid email address, e.g. you@company.com"),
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
      // A toast disappears. An inline confirmation stays on screen, so the
      // visitor is never left wondering whether the submission worked.
      setJoined(true);
      form.reset();
      toast({
        title: "Successfully joined mailing list!",
        description: "Look forward to hearing from us soon!",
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

  if (joined) {
    return (
      <div
        className={cn(
          "max-w-md mx-auto",
          "rounded-lg border border-green-600/40 bg-green-600/5",
          "px-5 py-4",
          "flex flex-col items-center gap-1 text-center",
        )}
        role="status"
      >
        <CheckCircle2
          className="h-6 w-6 text-green-600 dark:text-green-500"
          aria-hidden="true"
        />
        <p className="font-medium">You are on the list.</p>
        <p className="text-sm text-muted-foreground">
          Watch your inbox — we will email you as soon as there is something
          worth opening.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onSubmitFailure)}
        className={cn("flex flex-col gap-2 max-w-md mx-auto w-full")}
      >
        <div className="flex flex-col sm:flex-row gap-3 w-full">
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
            {submitting ? "Joining…" : "Get early access"}
            {submitting ? (
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            ) : (
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>

        {/* Inline validation: previously an invalid email only produced a
            toast, which is easy to miss and does not point at the field. */}
        {emailError && (
          <p className="text-sm text-destructive text-left" role="alert">
            {emailError}
          </p>
        )}

        <p className="text-xs text-muted-foreground text-center">
          One email when early access opens. No spam, and you can unsubscribe
          in one click.
        </p>
      </form>
    </Form>
  );
}

export default JoinMailingListForm;
