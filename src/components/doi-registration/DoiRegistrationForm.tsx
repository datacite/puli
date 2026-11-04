"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { DocLink } from "@/components/datacite/DocLink";
import { H1 } from "@/components/datacite/Headings";
import { Button } from "@/components/ui/button";
import { DOC_LINKS } from "./constants";
import { createEmptyDoiFormValues } from "./defaults";
import { DoiFormProvider } from "./form-context";
import { normalizeResourceTypes } from "./resource-output";
import { collectErrorPaths, type DoiFormValues, doiFormSchema } from "./schema";
import { OptionalFields } from "./sections/OptionalFields";
import { RecommendedFields } from "./sections/RecommendedFields";
import { RequiredFields } from "./sections/RequiredFields";

export function DoiRegistrationForm() {
  const defaultValues = useMemo(() => createEmptyDoiFormValues(), []);
  const form = useForm<DoiFormValues>({
    resolver: zodResolver(doiFormSchema),
    defaultValues,
    mode: "onSubmit",
  });

  const {
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const errorSummary = collectErrorPaths(
    errors as unknown as Record<string, unknown>,
  );

  const onValid = (values: DoiFormValues) => {
    const payload = normalizeResourceTypes(values);
    console.log("DOI registration form submitted (demo):", payload);
    toast.success("DOI form submitted (demo)", {
      description: "Form data was logged to the browser console.",
    });
  };

  const onInvalid = () => {
    toast.error("Please resolve the form errors before submitting.");
  };

  return (
    <DoiFormProvider form={form}>
      <form
        className="flex flex-col gap-10"
        onSubmit={handleSubmit(onValid, onInvalid)}
        noValidate
      >
        <header className="flex flex-col gap-3">
          <H1 className="text-datacite-blue-dark">Create DOI (Form)</H1>
          <p className="text-muted-foreground max-w-3xl">
            Frontend demo of DataCite&apos;s DOI registration form. More
            information about DOI registration via form can be found on our{" "}
            <DocLink href={DOC_LINKS.createForm}>Support Website</DocLink>.
            Required properties are marked with an asterisk.
          </p>
        </header>

        <RequiredFields />
        <RecommendedFields />
        <OptionalFields />

        {errorSummary.length > 0 ? (
          <div
            className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive"
            role="alert"
          >
            To save this DOI, first resolve the errors with these properties:{" "}
            {errorSummary.join(", ")}.
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3 border-t border-border pt-6">
          <Button type="submit" disabled={isSubmitting}>
            Create DOI
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => reset(createEmptyDoiFormValues())}
          >
            Cancel
          </Button>
        </div>
      </form>
    </DoiFormProvider>
  );
}
