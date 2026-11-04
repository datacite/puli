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
          resource. The default subject scheme is provided by the{" "}
          <a
            href={DOC_LINKS.oecdFos}
            target="_blank"
            rel="noopener noreferrer"
            className="text-datacite-blue-muted underline-offset-2 hover:underline"
          >
            OECD Fields of Science and Technology (FOS)
          </a>
          . Enter plain text in this demo.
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
        <RepeatableItem key={field.id} onRemove={() => remove(index)}>
          <FormField label="Subject">
            <Input
              {...register(`subjects.${index}.subject`)}
              placeholder="Subject or keyword"
            />
          </FormField>
          <FormField
            label="Subject Scheme"
            description="The name of the subject scheme or classification code or authority if one is used."
          >
            <Input {...register(`subjects.${index}.subjectScheme`)} />
          </FormField>
          <FormField
            label="Subject Scheme URI"
            description="The URI of the subject identifier scheme. For example http://id.loc.gov/authorities/subjects"
          >
            <Input {...register(`subjects.${index}.schemeUri`)} />
          </FormField>
          <FormField
            label="Classification Code"
            description="The classification code used for the subject term in the subject scheme"
          >
            <Input {...register(`subjects.${index}.classificationCode`)} />
          </FormField>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
