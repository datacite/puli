"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { DocLink } from "@/components/datacite/DocLink";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  DOC_LINKS,
  RELATED_IDENTIFIER_TYPES,
  RELATION_TYPES,
  REPEATABLE_CAPS,
  RESOURCE_TYPE_GENERAL,
} from "../constants";
import { emptyRelatedIdentifier } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function RelatedIdentifiersFields() {
  const form = useDoiForm();
  const { register, watch, formState } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "relatedIdentifiers",
  });
  const [show, setShow] = useState(true);
  const values = watch("relatedIdentifiers");

  return (
    <RepeatableList
      title="Related Identifiers"
      description={
        <>
          Identifiers of related resources. See the{" "}
          <DocLink href={DOC_LINKS.relatedIdentifierTypes}>
            supported identifier types
          </DocLink>
          .
        </>
      }
      count={fields.length}
      max={REPEATABLE_CAPS.relatedIdentifiers}
      emptyLabel="Add Related Identifier"
      addLabel="Add another related identifier"
      onAdd={() => append(emptyRelatedIdentifier())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => {
        const relationType = values?.[index]?.relationType;
        const isMetadataRelation = ["HasMetadata", "IsMetadataFor"].includes(
          relationType ?? "",
        );

        return (
          <RepeatableItem
            key={field.id}
            className="p-3"
            onRemove={() => remove(index)}
          >
            <div className="flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-[1.2fr_10rem_10rem_1fr]">
                <FormField label="Identifier">
                  <Input
                    {...register(
                      `relatedIdentifiers.${index}.relatedIdentifier`,
                    )}
                    placeholder="Related Identifier"
                  />
                </FormField>
                <FormField
                  label="ID Type"
                  error={fieldError(
                    formState.errors,
                    `relatedIdentifiers.${index}.relatedIdentifierType`,
                  )}
                >
                  <Select
                    {...register(
                      `relatedIdentifiers.${index}.relatedIdentifierType`,
                    )}
                  >
                    <option value="">Type</option>
                    {RELATED_IDENTIFIER_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </Select>
                </FormField>
                <FormField
                  label="Relation"
                  error={fieldError(
                    formState.errors,
                    `relatedIdentifiers.${index}.relationType`,
                  )}
                >
                  <Select
                    {...register(`relatedIdentifiers.${index}.relationType`)}
                  >
                    <option value="">Relation</option>
                    {RELATION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </Select>
                </FormField>
                <FormField label="Relation info">
                  <Input
                    {...register(
                      `relatedIdentifiers.${index}.relationTypeInformation`,
                    )}
                    placeholder="Optional"
                  />
                </FormField>
              </div>

              {isMetadataRelation ? (
                <div className="grid gap-3 sm:grid-cols-4">
                  <FormField
                    label="Resource Type"
                    error={fieldError(
                      formState.errors,
                      `relatedIdentifiers.${index}.resourceTypeGeneral`,
                    )}
                  >
                    <Select
                      {...register(
                        `relatedIdentifiers.${index}.resourceTypeGeneral`,
                      )}
                    >
                      <option value="">Select</option>
                      {RESOURCE_TYPE_GENERAL.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </Select>
                  </FormField>
                  <FormField label="Metadata Scheme">
                    <Input
                      {...register(
                        `relatedIdentifiers.${index}.relatedMetadataScheme`,
                      )}
                    />
                  </FormField>
                  <FormField
                    label="Scheme URI"
                    error={fieldError(
                      formState.errors,
                      `relatedIdentifiers.${index}.schemeUri`,
                    )}
                  >
                    <Input
                      {...register(`relatedIdentifiers.${index}.schemeUri`)}
                    />
                  </FormField>
                  <FormField label="Scheme Type">
                    <Input
                      {...register(`relatedIdentifiers.${index}.schemeType`)}
                    />
                  </FormField>
                </div>
              ) : null}
            </div>
          </RepeatableItem>
        );
      })}
    </RepeatableList>
  );
}
