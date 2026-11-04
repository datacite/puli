"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { REPEATABLE_CAPS } from "../constants";
import { emptyCreator } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableList } from "../RepeatableList";
import { PersonFields } from "./PersonFields";

export function CreatorsFields() {
  const form = useDoiForm();
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "creators",
  });
  const [show, setShow] = useState(true);
  const error = fieldError(form.formState.errors, "creators");

  return (
    <div className="flex flex-col gap-2">
      <RepeatableList
        title="Creators"
        description="The main researchers or organizations involved in producing the resource, in priority order."
        count={fields.length}
        max={REPEATABLE_CAPS.creators}
        emptyLabel="Add Creator"
        addLabel="Add another creator"
        onAdd={() => append(emptyCreator())}
        showItems={show}
        onToggleShow={() => setShow((v) => !v)}
      >
        {fields.map((field, index) => (
          <PersonFields
            key={field.id}
            basePath={`creators.${index}`}
            onRemove={fields.length > 1 ? () => remove(index) : undefined}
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
