"use client";

import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { fieldError, useDoiForm } from "../form-context";

export function PublisherFields() {
  const { register, watch, formState } = useDoiForm();
  const state = watch("state");

  return (
    <FormField
      id="publisher-name"
      label="Publisher"
      required={state !== "draft"}
      description="The name of the entity that holds, archives, publishes prints, distributes, releases, issues, or produces the resource. Publisher names and identifiers are provided by the Research Organization Registry (ROR). Enter plain text in this demo."
      error={fieldError(formState.errors, "publisher.name")}
    >
      <Input
        id="publisher-name"
        {...register("publisher.name")}
        placeholder="Publisher"
      />
    </FormField>
  );
}
