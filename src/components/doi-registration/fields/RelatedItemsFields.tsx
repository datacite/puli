"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { DocLink } from "@/components/datacite/DocLink";
import { FormField } from "@/components/datacite/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  DOC_LINKS,
  RELATED_IDENTIFIER_TYPES,
  RELATION_TYPES,
  REPEATABLE_CAPS,
  RESOURCE_TYPE_GENERAL,
} from "../constants";
import { emptyContributor, emptyCreator, emptyRelatedItem } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";
import { PersonFields } from "./PersonFields";

function RelatedItemCreators({ itemIndex }: { itemIndex: number }) {
  const form = useDoiForm();
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: `relatedItems.${itemIndex}.creators`,
  });
  const [show, setShow] = useState(true);

  return (
    <div className="flex flex-col gap-2 border-t border-border pt-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Related Item&apos;s Creators</p>
        {fields.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShow((v) => !v)}
          >
            {show ? "Hide" : "Show"}
          </Button>
        ) : null}
      </div>
      {show
        ? fields.map((field, index) => (
            <PersonFields
              key={field.id}
              basePath={`relatedItems.${itemIndex}.creators.${index}`}
              onRemove={() => remove(index)}
            />
          ))
        : null}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-fit"
        onClick={() => append(emptyCreator())}
      >
        Add creator
      </Button>
    </div>
  );
}

function RelatedItemContributors({ itemIndex }: { itemIndex: number }) {
  const form = useDoiForm();
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: `relatedItems.${itemIndex}.contributors`,
  });
  const [show, setShow] = useState(true);

  return (
    <div className="flex flex-col gap-2 border-t border-border pt-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Related Item&apos;s Contributors</p>
        {fields.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShow((v) => !v)}
          >
            {show ? "Hide" : "Show"}
          </Button>
        ) : null}
      </div>
      {show
        ? fields.map((field, index) => (
            <PersonFields
              key={field.id}
              basePath={`relatedItems.${itemIndex}.contributors.${index}`}
              showContributorType
              onRemove={() => remove(index)}
            />
          ))
        : null}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-fit"
        onClick={() => append(emptyContributor())}
      >
        Add contributor
      </Button>
    </div>
  );
}

export function RelatedItemsFields() {
  const form = useDoiForm();
  const { register, formState } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "relatedItems",
  });
  const [show, setShow] = useState(true);

  return (
    <RepeatableList
      title="Related Items"
      description="Related Items."
      count={fields.length}
      max={REPEATABLE_CAPS.relatedItems}
      emptyLabel="Add Related Item"
      addLabel="Add another related item"
      onAdd={() => append(emptyRelatedItem())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <RepeatableItem key={field.id} onRemove={() => remove(index)}>
          <FormField
            label="Title"
            description="One title by which the resource is known."
            error={fieldError(
              formState.errors,
              `relatedItems.${index}.titles.0.title`,
            )}
          >
            <Input
              {...register(`relatedItems.${index}.titles.0.title`)}
              placeholder="Title"
            />
          </FormField>
          <FormField
            label="Related Item Type"
            description="The type of the Related Item."
            error={fieldError(
              formState.errors,
              `relatedItems.${index}.relatedItemType`,
            )}
          >
            <Select {...register(`relatedItems.${index}.relatedItemType`)}>
              <option value="">Select Related Item Type</option>
              {RESOURCE_TYPE_GENERAL.map((type) => (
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
              `relatedItems.${index}.relationType`,
            )}
          >
            <Select {...register(`relatedItems.${index}.relationType`)}>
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
              {...register(`relatedItems.${index}.relationTypeInformation`)}
            />
          </FormField>
          <FormField
            label="Related Item Identifier"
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
              {...register(`relatedItems.${index}.relatedItemIdentifier`)}
            />
          </FormField>
          <FormField
            label="Related Identifier Type"
            description="The type of the Related Identifier."
          >
            <Select
              {...register(`relatedItems.${index}.relatedItemIdentifierType`)}
            >
              <option value="">Select Type</option>
              {RELATED_IDENTIFIER_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Volume" description="Volume of the related item.">
              <Input {...register(`relatedItems.${index}.volume`)} />
            </FormField>
            <FormField
              label="Issue"
              description="Issue number or name of the related item."
            >
              <Input {...register(`relatedItems.${index}.issue`)} />
            </FormField>
            <FormField
              label="Number"
              description="Number of the related item e.g. report number of article number."
            >
              <Input {...register(`relatedItems.${index}.number`)} />
            </FormField>
            <FormField
              label="Publication Year"
              description="The year when the resource was or will be made publicly available."
              error={fieldError(
                formState.errors,
                `relatedItems.${index}.publicationYear`,
              )}
            >
              <Input {...register(`relatedItems.${index}.publicationYear`)} />
            </FormField>
          </div>
          <RelatedItemCreators itemIndex={index} />
          <RelatedItemContributors itemIndex={index} />
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
