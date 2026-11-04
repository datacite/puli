"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CreatorLookupResult } from "@/lib/creator-lookup";
import { REPEATABLE_CAPS } from "../constants";
import { emptyCreator, emptyNameIdentifier } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableList } from "../RepeatableList";
import { PersonFields } from "./PersonFields";

function creatorFromLookup(result: CreatorLookupResult) {
  return {
    ...emptyCreator(result.nameType),
    name: result.name,
    givenName: result.givenName,
    familyName: result.familyName,
    nameIdentifiers: [
      {
        ...emptyNameIdentifier(),
        nameIdentifier: result.nameIdentifier,
        nameIdentifierScheme: result.nameIdentifierScheme,
        schemeUri: result.schemeUri,
      },
    ],
  };
}

function CreatorIdentifierLookup({
  disabled,
  onResolved,
}: {
  disabled?: boolean;
  onResolved: (result: CreatorLookupResult) => void;
}) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  const lookup = async () => {
    const query = value.trim();
    if (!query || loading || disabled) return;

    setLoading(true);
    try {
      const response = await fetch(
        `/api/creator-lookup?q=${encodeURIComponent(query)}`,
      );
      const payload = (await response.json()) as
        | CreatorLookupResult
        | { error?: string };

      if (!response.ok || !("nameType" in payload)) {
        throw new Error(
          "error" in payload && payload.error
            ? payload.error
            : "Lookup failed.",
        );
      }

      onResolved(payload);
      setValue("");
      toast.success(
        payload.nameType === "Personal"
          ? `Added person from ORCID: ${payload.name}`
          : `Added organization from ROR: ${payload.name}`,
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Lookup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-w-[16rem] flex-1 items-center gap-2 sm:max-w-md">
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Paste ORCID or ROR ID"
        className="h-8"
        disabled={disabled || loading}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            void lookup();
          }
        }}
        aria-label="Look up creator by ORCID or ROR"
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="shrink-0"
        disabled={disabled || loading || !value.trim()}
        onClick={() => void lookup()}
      >
        {loading ? <Loader2 className="animate-spin" /> : "Lookup"}
      </Button>
    </div>
  );
}

export function CreatorsFields() {
  const form = useDoiForm();
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "creators",
  });
  const [show, setShow] = useState(true);
  const error = fieldError(form.formState.errors, "creators");
  const atCap = fields.length >= REPEATABLE_CAPS.creators;

  return (
    <div className="flex flex-col gap-2">
      <RepeatableList
        title="Creators"
        description="The main researchers or organizations involved in producing the resource, in priority order. Add manually or look up an ORCID / ROR."
        count={fields.length}
        max={REPEATABLE_CAPS.creators}
        addActions={[
          {
            label: "Add person",
            onClick: () => append(emptyCreator("Personal")),
          },
          {
            label: "Add organization",
            onClick: () => append(emptyCreator("Organizational")),
          },
        ]}
        addActionsExtra={
          <CreatorIdentifierLookup
            disabled={atCap}
            onResolved={(result) => append(creatorFromLookup(result))}
          />
        }
        showItems={show}
        onToggleShow={() => setShow((v) => !v)}
      >
        {fields.map((field, index) => (
          <PersonFields
            key={field.id}
            basePath={`creators.${index}`}
            nameTypeMode="fixed"
            onRemove={() => remove(index)}
          />
        ))}
      </RepeatableList>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
