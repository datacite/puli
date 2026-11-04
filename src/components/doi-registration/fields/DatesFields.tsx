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
        <RepeatableItem key={field.id} onRemove={() => remove(index)}>
          <FormField
            label="Date"
            error={fieldError(formState.errors, `dates.${index}.date`)}
          >
            <Input {...register(`dates.${index}.date`)} placeholder="Date" />
          </FormField>
          <FormField
            label="Date Type"
            description="Type of date."
            error={fieldError(formState.errors, `dates.${index}.dateType`)}
          >
            <Select {...register(`dates.${index}.dateType`)}>
              <option value="">Select Date Type</option>
              {DATE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField
            label="Date Information"
            description="Specific information about the date, if appropriate."
          >
            <Input
              {...register(`dates.${index}.dateInformation`)}
              placeholder="Date Information"
            />
          </FormField>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
