"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { REPEATABLE_CAPS, TITLE_TYPES } from "../constants";
import { emptyTitle } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function TitlesFields() {
  const form = useDoiForm();
  const { register, formState } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "titles",
  });
  const [show, setShow] = useState(true);
  const listError = fieldError(formState.errors, "titles");

  return (
    <div className="flex flex-col gap-2">
      <RepeatableList
        title="Titles"
        description="One or more names or titles by which the resource is known."
        count={fields.length}
        max={REPEATABLE_CAPS.titles}
        emptyLabel="Add Title"
        addLabel="Add another title"
        onAdd={() => append(emptyTitle())}
        showItems={show}
        onToggleShow={() => setShow((v) => !v)}
      >
        {fields.map((field, index) => (
          <RepeatableItem
            key={field.id}
            onRemove={fields.length > 1 ? () => remove(index) : undefined}
          >
            <FormField
              label="Title"
              required
              error={fieldError(formState.errors, `titles.${index}.title`)}
            >
              <Input
                {...register(`titles.${index}.title`)}
                placeholder="Title"
              />
            </FormField>
            <FormField label="Title Type">
              <Select {...register(`titles.${index}.titleType`)}>
                <option value="">Select Title Type</option>
                {TITLE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField label="Language">
              <Input
                {...register(`titles.${index}.lang`)}
                placeholder="Language code"
              />
            </FormField>
          </RepeatableItem>
        ))}
      </RepeatableList>
      {listError ? (
        <p className="text-sm text-destructive" role="alert">
          {listError}
        </p>
      ) : null}
    </div>
  );
}
