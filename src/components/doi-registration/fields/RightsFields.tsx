"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { DocLink } from "@/components/datacite/DocLink";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { DOC_LINKS, REPEATABLE_CAPS } from "../constants";
import { emptyRights } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function RightsFields() {
  const form = useDoiForm();
  const { register, formState } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "rightsList",
  });
  const [show, setShow] = useState(true);

  return (
    <RepeatableList
      title="Rights"
      description={
        <>
          Rights information for the resource. Standard licenses:{" "}
          <DocLink href={DOC_LINKS.spdx}>SPDX</DocLink>.
        </>
      }
      count={fields.length}
      max={REPEATABLE_CAPS.rightsList}
      emptyLabel="Add Rights"
      addLabel="Add another rights entry"
      onAdd={() => append(emptyRights())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <RepeatableItem
          key={field.id}
          className="p-3"
          onRemove={() => remove(index)}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Rights">
              <Input
                {...register(`rightsList.${index}.rights`)}
                placeholder="Rights / license name"
              />
            </FormField>
            <FormField
              label="Rights URI"
              error={fieldError(
                formState.errors,
                `rightsList.${index}.rightsUri`,
              )}
            >
              <Input
                {...register(`rightsList.${index}.rightsUri`)}
                placeholder="https://"
              />
            </FormField>
          </div>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
