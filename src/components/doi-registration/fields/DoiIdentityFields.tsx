"use client";

import { RefreshCw, X } from "lucide-react";
import { DocLink } from "@/components/datacite/DocLink";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { DEMO_PREFIX, DOC_LINKS, DOI_STATES } from "../constants";
import { randomSuffix } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";

export function DoiAndUrlFields() {
  const { register, setValue, watch, formState } = useDoiForm();
  const state = watch("state");
  const prefix = watch("prefix") || DEMO_PREFIX;
  const suffix = watch("suffix");

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <FormField
        label="DOI"
        required
        description="A globally unique string that identifies the resource and can't be changed."
        error={fieldError(formState.errors, "suffix")}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            value={prefix}
            readOnly
            className="sm:max-w-28 bg-muted"
            aria-label="DOI prefix"
          />
          <span className="hidden sm:inline text-muted-foreground">/</span>
          <InputGroup className="flex-1">
            <InputGroupInput
              {...register("suffix")}
              placeholder="Suffix"
              aria-invalid={!!fieldError(formState.errors, "suffix")}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                type="button"
                aria-label="Generate random suffix"
                onClick={() =>
                  setValue("suffix", randomSuffix(), { shouldValidate: true })
                }
              >
                <RefreshCw />
              </InputGroupButton>
              <InputGroupButton
                type="button"
                aria-label="Clear suffix"
                onClick={() => setValue("suffix", "", { shouldValidate: true })}
              >
                <X />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
        {suffix ? (
          <p className="text-sm font-medium text-datacite-blue-dark">
            {prefix}/{suffix}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Use refresh for a random suffix, or clear to enter one manually.
          </p>
        )}
      </FormField>

      <FormField
        id="url"
        label="URL"
        required={state !== "draft"}
        description="Landing page for the resource (https preferred; http and ftp also supported)."
        error={fieldError(formState.errors, "url")}
      >
        <Input
          id="url"
          {...register("url")}
          placeholder="https://example.org"
          aria-invalid={!!fieldError(formState.errors, "url")}
        />
      </FormField>
    </div>
  );
}

export function DoiStateFields() {
  const { register, watch } = useDoiForm();
  const state = watch("state");

  return (
    <FormField
      label="State"
      required
      description={
        <>
          The state determines whether a DOI is registered in the global Handle
          System and if its metadata is publicly available. Once in Registered
          or Findable state, a DOI cannot be deleted.{" "}
          <DocLink href={DOC_LINKS.doiStates}>Learn more …</DocLink>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        {DOI_STATES.map((option) => (
          <label
            key={option.value}
            className="flex gap-3 rounded-md border border-border p-3 has-[:checked]:border-datacite-blue-muted"
          >
            <input
              type="radio"
              value={option.value}
              checked={state === option.value}
              {...register("state")}
              className="mt-1"
            />
            <span>
              <span className="font-medium">{option.label}</span>
              <span className="block text-sm text-muted-foreground">
                {option.description}
              </span>
            </span>
          </label>
        ))}
      </div>
    </FormField>
  );
}
