"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { REPEATABLE_CAPS } from "../constants";
import { emptyCreator } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableList } from "../RepeatableList";
import { IdentifierLookup, personFromLookup } from "./IdentifierLookup";
import { PersonFields } from "./PersonFields";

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
          <IdentifierLookup
            disabled={atCap}
            ariaLabel="Look up creator by ORCID or ROR"
            onResolved={(result) => append(personFromLookup(result))}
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
