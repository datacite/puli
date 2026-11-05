"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { DOC_LINKS, REPEATABLE_CAPS } from "../constants";
import { emptySubject } from "../defaults";
import { useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function SubjectsFields() {
  const form = useDoiForm();
  const { register } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "subjects",
  });
  const [show, setShow] = useState(true);

  return (
    <RepeatableList
      title="Subjects"
      description={
        <>
          Subject, keyword, classification code, or key phrase describing the
          resource. Default scheme:{" "}
          <a
            href={DOC_LINKS.oecdFos}
            target="_blank"
            rel="noopener noreferrer"
            className="text-datacite-blue-muted underline-offset-2 hover:underline"
          >
            OECD FOS
          </a>
          .
        </>
      }
      count={fields.length}
      max={REPEATABLE_CAPS.subjects}
      emptyLabel="Add Subject"
      addLabel="Add another subject"
      onAdd={() => append(emptySubject())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <RepeatableItem
          key={field.id}
          className="p-3"
          onRemove={() => remove(index)}
        >
          <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr_1fr_0.8fr]">
            <FormField label="Subject">
              <Input
                {...register(`subjects.${index}.subject`)}
                placeholder="Subject or keyword"
              />
            </FormField>
            <FormField label="Scheme">
              <Input
                {...register(`subjects.${index}.subjectScheme`)}
                placeholder="Subject scheme"
              />
            </FormField>
            <FormField label="Scheme URI">
              <Input
                {...register(`subjects.${index}.schemeUri`)}
                placeholder="https://"
              />
            </FormField>
            <FormField label="Code">
              <Input
                {...register(`subjects.${index}.classificationCode`)}
                placeholder="Code"
              />
            </FormField>
          </div>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
