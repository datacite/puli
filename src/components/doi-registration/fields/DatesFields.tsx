"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DATE_TYPES, REPEATABLE_CAPS } from "../constants";
import { emptyDate } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function DatesFields() {
  const form = useDoiForm();
  const { register, formState } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "dates",
  });
  const [show, setShow] = useState(true);

  return (
    <RepeatableList
      title="Dates"
      description="Different dates relevant to the resource."
      count={fields.length}
      max={REPEATABLE_CAPS.dates}
      emptyLabel="Add Date"
      addLabel="Add another date"
      onAdd={() => append(emptyDate())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <RepeatableItem
          key={field.id}
          className="p-3"
          onRemove={() => remove(index)}
        >
          <div className="grid gap-3 sm:grid-cols-[1fr_10rem_1.2fr]">
            <FormField
              label="Date"
              error={fieldError(formState.errors, `dates.${index}.date`)}
            >
              <Input {...register(`dates.${index}.date`)} placeholder="Date" />
            </FormField>
            <FormField
              label="Type"
              error={fieldError(formState.errors, `dates.${index}.dateType`)}
            >
              <Select {...register(`dates.${index}.dateType`)}>
                <option value="">Type</option>
                {DATE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField label="Information">
              <Input
                {...register(`dates.${index}.dateInformation`)}
                placeholder="Date information"
              />
            </FormField>
          </div>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
