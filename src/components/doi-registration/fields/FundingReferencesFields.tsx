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
      description="Information about financial support (funding) for the resource being registered."
      count={fields.length}
      max={REPEATABLE_CAPS.fundingReferences}
      emptyLabel="Add Funding Reference"
      addLabel="Add another funding reference"
      onAdd={() => append(emptyFundingReference())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <RepeatableItem key={field.id} onRemove={() => remove(index)}>
          <FormField
            label="Funder Name"
            description={
              <>
                Funder names and identifiers are provided by the{" "}
                <DocLink href={DOC_LINKS.crossrefFunders}>
                  Crossref Funder Registry
                </DocLink>
                . Enter plain text in this demo.
              </>
            }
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
          <FormField
            label="Funder Identifier"
            description="Uniquely identifies a funding entity."
          >
            <Input
              {...register(`fundingReferences.${index}.funderIdentifier`)}
            />
          </FormField>
          <FormField
            label="Funder Identifier Type"
            description="The type of funder identifier, one of Crossref Funder ID, GRID, ISNI, or ROR."
          >
            <Select
              {...register(`fundingReferences.${index}.funderIdentifierType`)}
            >
              <option value="">Select Type</option>
              {FUNDER_IDENTIFIER_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField
            label="Award Number"
            description="The code assigned by the funder to a sponsored award (grant)."
          >
            <Input {...register(`fundingReferences.${index}.awardNumber`)} />
          </FormField>
          <FormField
            label="Award Title"
            description="The human readable title or name of the award (grant)."
          >
            <Input {...register(`fundingReferences.${index}.awardTitle`)} />
          </FormField>
          <FormField
            label="Award URI"
            description={
              <>
                The URI leading to a page provided by the funder for more
                information about the award (grant). For example,{" "}
                <DocLink href={DOC_LINKS.awardUriExample}>
                  {DOC_LINKS.awardUriExample}
                </DocLink>
              </>
            }
            error={fieldError(
              formState.errors,
              `fundingReferences.${index}.awardUri`,
            )}
          >
            <Input {...register(`fundingReferences.${index}.awardUri`)} />
          </FormField>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
