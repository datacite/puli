"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { REPEATABLE_CAPS } from "../constants";
import { emptyContributor } from "../defaults";
import { useDoiForm } from "../form-context";
import { RepeatableList } from "../RepeatableList";
import { PersonFields } from "./PersonFields";

export function ContributorsFields() {
  const form = useDoiForm();
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "contributors",
  });
  const [show, setShow] = useState(true);

  return (
    <RepeatableList
      title="Contributors"
      description="The institution or person responsible for collecting, managing, distributing, or otherwise contributing to the development of the resource."
      count={fields.length}
      max={REPEATABLE_CAPS.contributors}
      emptyLabel="Add Contributor"
      addLabel="Add another contributor"
      onAdd={() => append(emptyContributor())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <PersonFields
          key={field.id}
          basePath={`contributors.${index}`}
          showContributorType
          onRemove={() => remove(index)}
        />
      ))}
    </RepeatableList>
  );
}
