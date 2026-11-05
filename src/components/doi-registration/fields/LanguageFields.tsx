"use client";

import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { fieldError, useDoiForm } from "../form-context";

export function LanguageFields() {
  const { register, formState } = useDoiForm();

  return (
    <FormField
      id="language"
      label="Language"
      description="Primary language (ISO 639), e.g. en or eng."
      error={fieldError(formState.errors, "language")}
    >
      <Input
        id="language"
        {...register("language")}
        placeholder="e.g. en"
      />
    </FormField>
  );
}

export function VersionField() {
  const { register } = useDoiForm();

  return (
    <FormField
      id="version"
      label="Version"
      description="The version number of the resource."
    >
      <Input id="version" {...register("version")} placeholder="Version" />
    </FormField>
  );
}
