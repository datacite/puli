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
      description="Identifiers of related resources."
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
          <RepeatableItem key={field.id} onRemove={() => remove(index)}>
            <FormField
              label="Related Identifier"
              description={
                <>
                  Must be a globally unique identifier. Visit the DataCite
                  Metadata Schema documentation for{" "}
                  <DocLink href={DOC_LINKS.relatedIdentifierTypes}>
                    the list of supported unique identifiers.
                  </DocLink>
                </>
              }
            >
              <Input
                {...register(`relatedIdentifiers.${index}.relatedIdentifier`)}
                placeholder="Related Identifier"
              />
            </FormField>
            <FormField
              label="Related Identifier Type"
              description="The type of the Related Identifier."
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
                <option value="">Select Type</option>
                {RELATED_IDENTIFIER_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField
              label="Relation Type"
              description="The type of the Relation."
              error={fieldError(
                formState.errors,
                `relatedIdentifiers.${index}.relationType`,
              )}
            >
              <Select {...register(`relatedIdentifiers.${index}.relationType`)}>
                <option value="">Select Relation Type</option>
                {RELATION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField
              label="Relation Type Information"
              description="Text to support the Relation Type."
            >
              <Input
                {...register(
                  `relatedIdentifiers.${index}.relationTypeInformation`,
                )}
              />
            </FormField>
            {isMetadataRelation ? (
              <>
                <FormField
                  label="Resource Type General"
                  description="The general type of the related resource."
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
                    <option value="">Select Resource Type General</option>
                    {RESOURCE_TYPE_GENERAL.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </Select>
                </FormField>
                <FormField
                  label="Related Metadata Scheme"
                  description="The name of the scheme."
                >
                  <Input
                    {...register(
                      `relatedIdentifiers.${index}.relatedMetadataScheme`,
                    )}
                  />
                </FormField>
                <FormField
                  label="Scheme URI"
                  description="The URI of the relatedMetadataScheme."
                  error={fieldError(
                    formState.errors,
                    `relatedIdentifiers.${index}.schemeUri`,
                  )}
                >
                  <Input
                    {...register(`relatedIdentifiers.${index}.schemeUri`)}
                  />
                </FormField>
                <FormField
                  label="Scheme Type"
                  description="The type of the relatedMetadataScheme, linked with the schemeURI."
                >
                  <Input
                    {...register(`relatedIdentifiers.${index}.schemeType`)}
                  />
                </FormField>
              </>
            ) : null}
          </RepeatableItem>
        );
      })}
    </RepeatableList>
  );
}
