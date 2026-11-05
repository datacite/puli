"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { DocLink } from "@/components/datacite/DocLink";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  DOC_LINKS,
  FUNDER_IDENTIFIER_TYPES,
  REPEATABLE_CAPS,
} from "../constants";
import { emptyFundingReference } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function FundingReferencesFields() {
  const form = useDoiForm();
  const { register, formState } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "fundingReferences",
  });
  const [show, setShow] = useState(true);

  return (
    <RepeatableList
      title="Funding References"
      description={
        <>
          Financial support for the resource. Funders:{" "}
          <DocLink href={DOC_LINKS.crossrefFunders}>
            Crossref Funder Registry
          </DocLink>
          .
        </>
      }
      count={fields.length}
      max={REPEATABLE_CAPS.fundingReferences}
      emptyLabel="Add Funding Reference"
      addLabel="Add another funding reference"
      onAdd={() => append(emptyFundingReference())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <RepeatableItem
          key={field.id}
          className="p-3"
          onRemove={() => remove(index)}
        >
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr_10rem]">
              <FormField
                label="Funder Name"
                error={fieldError(
                  formState.errors,
                  `fundingReferences.${index}.funderName`,
                )}
              >
                <Input
                  {...register(`fundingReferences.${index}.funderName`)}
                  placeholder="Funder Name"
                />
              </FormField>
              <FormField label="Funder ID">
                <Input
                  {...register(`fundingReferences.${index}.funderIdentifier`)}
                  placeholder="Identifier"
                />
              </FormField>
              <FormField label="ID Type">
                <Select
                  {...register(
                    `fundingReferences.${index}.funderIdentifierType`,
                  )}
                >
                  <option value="">Type</option>
                  {FUNDER_IDENTIFIER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <FormField label="Award Number">
                <Input
                  {...register(`fundingReferences.${index}.awardNumber`)}
                  placeholder="Award number"
                />
              </FormField>
              <FormField label="Award Title">
                <Input
                  {...register(`fundingReferences.${index}.awardTitle`)}
                  placeholder="Award title"
                />
              </FormField>
              <FormField
                label="Award URI"
                error={fieldError(
                  formState.errors,
                  `fundingReferences.${index}.awardUri`,
                )}
              >
                <Input
                  {...register(`fundingReferences.${index}.awardUri`)}
                  placeholder="https://"
                />
              </FormField>
            </div>
          </div>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
