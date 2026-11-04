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
      description="The primary language of the resource. The default Language vocabulary is provided by ISO 639-1. Any new language should be provided using two-letter or three-letter language codes."
      error={fieldError(formState.errors, "language")}
    >
      <Input
        id="language"
        {...register("language")}
        placeholder="Language code (e.g. en)"
      />
    </FormField>
  );
}
