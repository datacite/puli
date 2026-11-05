"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { REPEATABLE_CAPS } from "../constants";
import { emptyAlternateIdentifier } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function AlternateIdentifiersFields() {
  const form = useDoiForm();
  const { register, formState } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "alternateIdentifiers",
  });
  const [show, setShow] = useState(true);

  return (
    <RepeatableList
      title="Alternate Identifiers"
      description="An identifier or identifiers other than the primary Identifier applied to the resource being registered."
      count={fields.length}
      max={REPEATABLE_CAPS.alternateIdentifiers}
      emptyLabel="Add Alternate Identifier"
      addLabel="Add another alternate identifier"
      onAdd={() => append(emptyAlternateIdentifier())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <RepeatableItem
          key={field.id}
          className="p-3"
          onRemove={() => remove(index)}
        >
          <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
            <FormField
              label="Identifier"
              error={fieldError(
                formState.errors,
                `alternateIdentifiers.${index}.alternateIdentifier`,
              )}
            >
              <Input
                {...register(
                  `alternateIdentifiers.${index}.alternateIdentifier`,
                )}
                placeholder="Alternate Identifier"
              />
            </FormField>
            <FormField label="Type">
              <Input
                {...register(
                  `alternateIdentifiers.${index}.alternateIdentifierType`,
                )}
                placeholder="Type"
              />
            </FormField>
          </div>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
