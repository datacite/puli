"use client";

import { useState } from "react";
import { FormField } from "@/components/datacite/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { MAX_MINT_FUTURE_OFFSET, RESOURCE_TYPE_GENERAL } from "../constants";
import { fieldError, useDoiForm } from "../form-context";

export function ResourceTypeFields() {
  const { register, watch, formState } = useDoiForm();
  const state = watch("state");
  const resourceTypeGeneral = watch("types.resourceTypeGeneral");
  const isOther = resourceTypeGeneral === "Other";
  const [showResourceOutput, setShowResourceOutput] = useState(false);

  const showOutput = isOther || showResourceOutput;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <FormField
        label="Resource Type General"
        required={state !== "draft"}
        description="The general type of the resource. Choose Other to describe a custom resource output."
        error={fieldError(formState.errors, "types.resourceTypeGeneral")}
      >
        <Select {...register("types.resourceTypeGeneral")}>
          <option value="">Select Resource Type General</option>
          {RESOURCE_TYPE_GENERAL.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
      </FormField>

      {showOutput ? (
        <FormField
          id="resource-output"
          label="Resource Output"
          description="A single term describing the resource in more detail."
        >
          <Input
            id="resource-output"
            {...register("types.resourceType")}
            placeholder="Resource Output"
          />
          {!isOther ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-fit px-0"
              onClick={() => setShowResourceOutput(false)}
            >
              Hide resource output
            </Button>
          ) : null}
        </FormField>
      ) : (
        <div className="flex items-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowResourceOutput(true)}
          >
            Specify resource output
          </Button>
        </div>
      )}
    </div>
  );
}

export function PublicationYearField() {
  const { register, watch, formState } = useDoiForm();
  const state = watch("state");
  const maxYear = new Date().getFullYear() + MAX_MINT_FUTURE_OFFSET;

  return (
    <FormField
      id="publication-year"
      label="Publication Year"
      required={state !== "draft"}
      description="The year when the resource was or will be made publicly available."
      error={fieldError(formState.errors, "publicationYear")}
    >
      <Input
        id="publication-year"
        {...register("publicationYear")}
        placeholder="Publication Year"
      />
      <p className="text-sm text-muted-foreground">
        Must be a year between 1000 and {maxYear}.
      </p>
    </FormField>
  );
}
