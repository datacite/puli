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
              nameTypeMode="fixed"
              onRemove={() => remove(index)}
            />
          ))
        : null}
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => append(emptyContributor("Personal"))}
        >
          Add person
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => append(emptyContributor("Organizational"))}
        >
          Add organization
        </Button>
      </div>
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
        <RepeatableItem
          key={field.id}
          className="p-3"
          onRemove={() => remove(index)}
        >
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-[1.4fr_10rem_10rem]">
              <FormField
                label="Title"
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
                label="Item Type"
                error={fieldError(
                  formState.errors,
                  `relatedItems.${index}.relatedItemType`,
                )}
              >
                <Select {...register(`relatedItems.${index}.relatedItemType`)}>
                  <option value="">Type</option>
                  {RESOURCE_TYPE_GENERAL.map((type) => (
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
                  `relatedItems.${index}.relationType`,
                )}
              >
                <Select {...register(`relatedItems.${index}.relationType`)}>
                  <option value="">Relation</option>
                  {RELATION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1.2fr_10rem_1fr]">
              <FormField
                label="Identifier"
                description={
                  <>
                    Unique ID —{" "}
                    <DocLink href={DOC_LINKS.relatedIdentifierTypes}>
                      supported types
                    </DocLink>
                  </>
                }
              >
                <Input
                  {...register(`relatedItems.${index}.relatedItemIdentifier`)}
                  placeholder="Identifier"
                />
              </FormField>
              <FormField label="ID Type">
                <Select
                  {...register(
                    `relatedItems.${index}.relatedItemIdentifierType`,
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
              <FormField label="Relation info">
                <Input
                  {...register(
                    `relatedItems.${index}.relationTypeInformation`,
                  )}
                  placeholder="Optional"
                />
              </FormField>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <FormField label="Volume">
                <Input {...register(`relatedItems.${index}.volume`)} />
              </FormField>
              <FormField label="Issue">
                <Input {...register(`relatedItems.${index}.issue`)} />
              </FormField>
              <FormField label="Number">
                <Input {...register(`relatedItems.${index}.number`)} />
              </FormField>
              <FormField
                label="Year"
                error={fieldError(
                  formState.errors,
                  `relatedItems.${index}.publicationYear`,
                )}
              >
                <Input
                  {...register(`relatedItems.${index}.publicationYear`)}
                  placeholder="YYYY"
                />
              </FormField>
            </div>
            <RelatedItemCreators itemIndex={index} />
            <RelatedItemContributors itemIndex={index} />
          </div>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
