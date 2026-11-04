"use client";

import { useEffect, useMemo, useState } from "react";
import { FormField } from "@/components/datacite/FormField";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import { MAX_MINT_FUTURE_OFFSET } from "../constants";
import { fieldError, useDoiForm } from "../form-context";
import {
  displayResourceOutput,
  mapResourceOutputToTypes,
  STANDARD_RESOURCE_OUTPUTS,
} from "../resource-output";

export function ResourceTypeFields() {
  const { register, setValue, watch, formState, trigger } = useDoiForm();
  const state = watch("state");
  const resourceTypeGeneral = watch("types.resourceTypeGeneral");
  const resourceType = watch("types.resourceType");

  const selected = displayResourceOutput(resourceTypeGeneral, resourceType);
  const isCustomOutput =
    resourceTypeGeneral === "Other" && resourceType.trim().length > 0;
  const selectedIsStandard = STANDARD_RESOURCE_OUTPUTS.includes(
    selected as (typeof STANDARD_RESOURCE_OUTPUTS)[number],
  );
  const [inputValue, setInputValue] = useState(selected);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isCustomOutput) {
      setInputValue(selected);
    }
  }, [selected, isCustomOutput]);

  const filteredItems = useMemo(() => {
    const query = inputValue.trim().toLowerCase();
    if (!query) return [...STANDARD_RESOURCE_OUTPUTS];
    return STANDARD_RESOURCE_OUTPUTS.filter((item) =>
      item.toLowerCase().includes(query),
    );
  }, [inputValue]);

  const exactMatch = STANDARD_RESOURCE_OUTPUTS.some(
    (item) => item.toLowerCase() === inputValue.trim().toLowerCase(),
  );
  const canUseCustom = inputValue.trim().length > 0 && !exactMatch;

  const applyOutput = (raw: string) => {
    const mapped = mapResourceOutputToTypes(raw);
    setValue("types.resourceTypeGeneral", mapped.resourceTypeGeneral, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("types.resourceType", mapped.resourceType, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setInputValue(
      displayResourceOutput(mapped.resourceTypeGeneral, mapped.resourceType),
    );
    void trigger("types.resourceTypeGeneral");
  };

  if (isCustomOutput) {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <FormField
          label="Resource Type General"
          description="Assigned automatically because this resource output is not a standard type."
        >
          <Input value="Other" readOnly disabled className="bg-muted" />
        </FormField>

        <FormField
          id="resource-output"
          label="Resource Output"
          required={state !== "draft"}
          description="A custom resource output. Clear or choose a standard type to switch back."
          error={fieldError(formState.errors, "types.resourceTypeGeneral")}
        >
          <Input
            id="resource-output"
            {...register("types.resourceType", {
              onChange: (event) => {
                const next = event.target.value;
                if (!next.trim()) {
                  applyOutput("");
                  return;
                }
                applyOutput(next);
              },
            })}
            placeholder="Resource Output"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-fit px-0"
            onClick={() => applyOutput("")}
          >
            Choose a standard resource output
          </Button>
        </FormField>
      </div>
    );
  }

  return (
    <FormField
      label="Resource Output"
      required={state !== "draft"}
      description="Select a standard resource type, or type a custom value if none of the options fit."
      error={fieldError(formState.errors, "types.resourceTypeGeneral")}
    >
      <Combobox
        items={filteredItems}
        value={selectedIsStandard ? selected : null}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        open={open}
        onOpenChange={setOpen}
        onValueChange={(value) => {
          if (value == null) {
            applyOutput("");
            return;
          }
          applyOutput(String(value));
          setOpen(false);
        }}
      >
        <ComboboxInput
          id="resource-output"
          placeholder="Select or type a resource output"
          showClear={!!selected || !!inputValue}
          className="w-full"
          onClear={() => {
            applyOutput("");
            setOpen(false);
          }}
          onBlur={() => {
            if (inputValue.trim() !== selected) {
              applyOutput(inputValue);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && canUseCustom) {
              event.preventDefault();
              applyOutput(inputValue);
              setOpen(false);
            }
          }}
          aria-invalid={
            !!fieldError(formState.errors, "types.resourceTypeGeneral")
          }
        />
        <ComboboxContent className="w-[var(--anchor-width)]">
          <ComboboxEmpty>
            {canUseCustom
              ? `Press Enter to use “${inputValue.trim()}”`
              : "No matching resource outputs."}
          </ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
          {canUseCustom ? (
            <button
              type="button"
              className="text-sm text-datacite-blue-muted hover:bg-accent w-full px-2 py-2 text-left"
              onMouseDown={(event) => {
                event.preventDefault();
                applyOutput(inputValue);
                setOpen(false);
              }}
            >
              Use “{inputValue.trim()}”
            </button>
          ) : null}
        </ComboboxContent>
      </Combobox>
    </FormField>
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
