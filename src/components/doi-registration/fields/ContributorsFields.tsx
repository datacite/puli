"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { REPEATABLE_CAPS } from "../constants";
import { emptyContributor } from "../defaults";
import { useDoiForm } from "../form-context";
import { RepeatableList } from "../RepeatableList";
import { IdentifierLookup, personFromLookup } from "./IdentifierLookup";
import { PersonFields } from "./PersonFields";

export function ContributorsFields() {
  const form = useDoiForm();
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "contributors",
  });
  const [show, setShow] = useState(true);
  const atCap = fields.length >= REPEATABLE_CAPS.contributors;

  return (
    <RepeatableList
      title="Contributors"
      description="The institution or person responsible for collecting, managing, distributing, or otherwise contributing to the development of the resource. Add manually or look up an ORCID / ROR."
      count={fields.length}
      max={REPEATABLE_CAPS.contributors}
      addActions={[
        {
          label: "Add person",
          onClick: () => append(emptyContributor("Personal")),
        },
        {
          label: "Add organization",
          onClick: () => append(emptyContributor("Organizational")),
        },
      ]}
      addActionsExtra={
        <IdentifierLookup
          disabled={atCap}
          ariaLabel="Look up contributor by ORCID or ROR"
          onResolved={(result) =>
            append({
              ...personFromLookup(result),
              contributorType: "",
            })
          }
        />
      }
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <PersonFields
          key={field.id}
          basePath={`contributors.${index}`}
          showContributorType
          nameTypeMode="fixed"
          onRemove={() => remove(index)}
        />
      ))}
    </RepeatableList>
  );
}
