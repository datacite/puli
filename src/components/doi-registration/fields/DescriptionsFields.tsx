"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DESCRIPTION_TYPES, REPEATABLE_CAPS } from "../constants";
import { emptyDescription } from "../defaults";
import { useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function DescriptionsFields() {
  const form = useDoiForm();
  const { register, watch } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "descriptions",
  });
  const [show, setShow] = useState(true);
  const values = watch("descriptions");

  return (
    <RepeatableList
      title="Descriptions"
      description="Additional information about the resource that does not fit in any of the other categories."
      count={fields.length}
      max={REPEATABLE_CAPS.descriptions}
      emptyLabel="Add Description"
      addLabel="Add another description"
      onAdd={() => append(emptyDescription())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => {
        const isSeries =
          values?.[index]?.descriptionType === "SeriesInformation";
        return (
          <RepeatableItem
            key={field.id}
            className="p-3"
            onRemove={() => remove(index)}
          >
            <div className="flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-[12rem_7rem]">
                <FormField label="Type">
                  <Select
                    {...register(`descriptions.${index}.descriptionType`)}
                  >
                    {DESCRIPTION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </Select>
                </FormField>
                <FormField label="Language">
                  <Input
                    {...register(`descriptions.${index}.lang`)}
                    placeholder="e.g. en"
                  />
                </FormField>
              </div>
              <FormField
                label="Description"
                description={
                  isSeries
                    ? "Series title, volume(issue), firstpage-lastpage"
                    : undefined
                }
              >
                <Textarea
                  {...register(`descriptions.${index}.description`)}
                  placeholder="Description"
                  className="min-h-16"
                />
              </FormField>
            </div>
          </RepeatableItem>
        );
      })}
    </RepeatableList>
  );
}
