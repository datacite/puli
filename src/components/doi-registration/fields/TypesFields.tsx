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
import { fieldError, useDoiForm } from "../form-context";
import {
  displayResourceObject,
  mapResourceObjectToGeneral,
  RESOURCE_OBJECT_OPTIONS,
} from "../resource-output";

const RESOURCE_TYPE_ANCHOR_ID = "resource-type-field";
const ADDITIONAL_METADATA_ID = "additional-metadata";

function jumpToResourceType() {
  const section = document.getElementById(ADDITIONAL_METADATA_ID);
  const toggle = section?.querySelector<HTMLButtonElement>(
    '[aria-expanded="false"]',
  );
  toggle?.click();

  window.setTimeout(() => {
    document
      .getElementById(RESOURCE_TYPE_ANCHOR_ID)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, toggle ? 50 : 0);
}

export function ResourceObjectFields() {
  const { setValue, watch, formState, trigger } = useDoiForm();
  const state = watch("state");
  const resourceTypeGeneral = watch("types.resourceTypeGeneral");

  const selected = displayResourceObject(resourceTypeGeneral);
  const selectedIsStandard = RESOURCE_OBJECT_OPTIONS.includes(
    selected as (typeof RESOURCE_OBJECT_OPTIONS)[number],
  );
  const [inputValue, setInputValue] = useState(selected);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setInputValue(selected);
  }, [selected]);

  const filteredItems = useMemo(() => {
    const query = inputValue.trim().toLowerCase();
    if (!query) return [...RESOURCE_OBJECT_OPTIONS];
    return RESOURCE_OBJECT_OPTIONS.filter((item) =>
      item.toLowerCase().includes(query),
    );
  }, [inputValue]);

  const exactMatch = RESOURCE_OBJECT_OPTIONS.some(
    (item) => item.toLowerCase() === inputValue.trim().toLowerCase(),
  );
  const canUseCustom = inputValue.trim().length > 0 && !exactMatch;

  const applyObject = (raw: string) => {
    const trimmed = raw.trim();
    const general = mapResourceObjectToGeneral(trimmed);
    setValue("types.resourceTypeGeneral", general, {
      shouldDirty: true,
      shouldValidate: true,
    });
    // Unknown free text → Other + seed Resource Type so the detail isn't lost.
    if (
      general === "Other" &&
      trimmed &&
      trimmed.toLowerCase() !== "other"
    ) {
      setValue("types.resourceType", trimmed, {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
    setInputValue(displayResourceObject(general));
    void trigger("types.resourceTypeGeneral");
  };

  return (
    <div className="flex flex-col gap-2">
      <FormField
        label="Object Type"
        required={state !== "draft"}
        description="The general category of the object based on DataCite's controlled list"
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
              applyObject("");
              return;
            }
            applyObject(String(value));
            setOpen(false);
          }}
        >
          <ComboboxInput
            id="object-type"
            placeholder="Select an object type"
            showClear={!!selected || !!inputValue}
            className="w-full"
            onClear={() => {
              applyObject("");
              setOpen(false);
            }}
            onBlur={() => {
              if (inputValue.trim() !== selected) {
                applyObject(inputValue);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && canUseCustom) {
                event.preventDefault();
                applyObject(inputValue);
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
                ? `Press Enter to use Other for “${inputValue.trim()}”`
                : "No matching object types."}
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
                  applyObject(inputValue);
                  setOpen(false);
                }}
              >
                Use Other for “{inputValue.trim()}”
              </button>
            ) : null}
          </ComboboxContent>
        </Combobox>
      </FormField>

      <p className="text-sm text-muted-foreground">
        If you want to add an additional free-text category, add it to Object
        Other Type in the additional metadata.{" "}
        <Button
          type="button"
          variant="link"
          size="sm"
          className="h-auto px-0 text-sm"
          onClick={jumpToResourceType}
        >
          Jump to Object Other Type
        </Button>
      </p>
    </div>
  );
}

export function ResourceTypeFields() {
  const { register, watch } = useDoiForm();
  const resourceTypeGeneral = watch("types.resourceTypeGeneral");
  const resourceObject = displayResourceObject(resourceTypeGeneral);

  return (
    <div
      id={RESOURCE_TYPE_ANCHOR_ID}
      className="grid scroll-mt-8 gap-4 sm:grid-cols-2"
    >
      <FormField
        label="Object Type"
        description="From Mandatory Metadata (not editable here)."
      >
        <Input
          value={resourceObject || "—"}
          readOnly
          disabled
          className="bg-muted"
          aria-label="Current object type"
        />
      </FormField>

      <FormField
        id="resource-type"
        label="Object Other Type"
        description="Optional free-text category that further describes the object."
      >
        <Input
          id="resource-type"
          {...register("types.resourceType")}
          placeholder="e.g. Gene expression data"
        />
      </FormField>
    </div>
  );
}

export function PublicationYearField() {
  const { register, watch, formState } = useDoiForm();
  const state = watch("state");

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
    </FormField>
  );
}
