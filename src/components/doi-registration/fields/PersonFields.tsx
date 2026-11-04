"use client";

import { type FieldPath, useFieldArray } from "react-hook-form";
import { FormField } from "@/components/datacite/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CONTRIBUTOR_TYPES, REPEATABLE_CAPS } from "../constants";
import { emptyAffiliation, emptyNameIdentifier } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem } from "../RepeatableList";
import type { DoiFormValues } from "../schema";

type PersonFieldsProps = {
  basePath:
    | `creators.${number}`
    | `contributors.${number}`
    | `relatedItems.${number}.creators.${number}`
    | `relatedItems.${number}.contributors.${number}`;
  showContributorType?: boolean;
  onRemove?: () => void;
};

export function PersonFields({
  basePath,
  showContributorType,
  onRemove,
}: PersonFieldsProps) {
  const form = useDoiForm();
  const { register, watch, setValue, formState } = form;
  const nameType = watch(`${basePath}.nameType` as FieldPath<DoiFormValues>);
  const isPersonal = nameType === "Personal";

  const nameIdentifiers = useFieldArray({
    control: form.control,
    name: `${basePath}.nameIdentifiers` as never,
  });
  const affiliations = useFieldArray({
    control: form.control,
    name: `${basePath}.affiliation` as never,
  });

  const givenNamePath = `${basePath}.givenName` as FieldPath<DoiFormValues>;
  const familyNamePath = `${basePath}.familyName` as FieldPath<DoiFormValues>;
  const namePath = `${basePath}.name` as FieldPath<DoiFormValues>;
  const givenNameRegister = register(givenNamePath);
  const familyNameRegister = register(familyNamePath);

  const syncNameFromParts = (given: string, family: string) => {
    if (!isPersonal) return;
    setValue(namePath, [given, family].filter(Boolean).join(" "), {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <RepeatableItem onRemove={onRemove}>
      {showContributorType ? (
        <FormField
          label="Contributor Type"
          required
          description="The type of contributor of the resource."
          error={fieldError(formState.errors, `${basePath}.contributorType`)}
        >
          <Select
            {...register(
              `${basePath}.contributorType` as FieldPath<DoiFormValues>,
            )}
          >
            <option value="">Select Contributor Type</option>
            {CONTRIBUTOR_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </FormField>
      ) : null}

      <fieldset className="flex flex-wrap gap-4">
        <legend className="sr-only">Name type</legend>
        {(
          [
            ["Personal", "Person"],
            ["Organizational", "Organization"],
            ["", "Unknown"],
          ] as const
        ).map(([value, label]) => (
          <label key={label} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              value={value}
              checked={nameType === value}
              onChange={() =>
                setValue(
                  `${basePath}.nameType` as FieldPath<DoiFormValues>,
                  value,
                  { shouldValidate: true },
                )
              }
            />
            {label}
          </label>
        ))}
      </fieldset>

      {isPersonal ? (
        <>
          <FormField
            label="Given Name"
            description="The personal or first name of the creator."
          >
            <Input
              {...givenNameRegister}
              placeholder="Given Name"
              onChange={(event) => {
                givenNameRegister.onChange(event);
                syncNameFromParts(
                  event.target.value,
                  String(watch(familyNamePath) ?? ""),
                );
              }}
            />
          </FormField>
          <FormField
            label="Family Name"
            description="The surname or last name of the creator."
          >
            <Input
              {...familyNameRegister}
              placeholder="Family Name"
              onChange={(event) => {
                familyNameRegister.onChange(event);
                syncNameFromParts(
                  String(watch(givenNamePath) ?? ""),
                  event.target.value,
                );
              }}
            />
          </FormField>
        </>
      ) : null}

      <FormField
        label="Name"
        required
        error={fieldError(formState.errors, `${basePath}.name`)}
      >
        <Input
          {...register(namePath)}
          placeholder="Name"
          readOnly={isPersonal}
        />
      </FormField>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Name Identifier</p>
        <p className="text-sm text-muted-foreground">
          Use name identifier expressed as URL. Uniquely identifies an
          individual or legal entity, according to various schemas, e.g. ORCID,
          ROR or ISNI. (Lookup autofill is not wired in this demo.)
        </p>
        {nameIdentifiers.fields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <Input
              {...register(
                `${basePath}.nameIdentifiers.${index}.nameIdentifier` as FieldPath<DoiFormValues>,
              )}
              placeholder="Name Identifier"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => nameIdentifiers.remove(index)}
            >
              Remove
            </Button>
          </div>
        ))}
        {nameIdentifiers.fields.length < REPEATABLE_CAPS.nameIdentifiers ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={() => nameIdentifiers.append(emptyNameIdentifier())}
          >
            Add another name identifier
          </Button>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Affiliation</p>
        <p className="text-sm text-muted-foreground">
          Affiliation names and identifiers are provided by the Research
          Organization Registry (ROR). Enter plain text in this demo.
        </p>
        {affiliations.fields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <Input
              {...register(
                `${basePath}.affiliation.${index}.name` as FieldPath<DoiFormValues>,
              )}
              placeholder="Affiliation"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => affiliations.remove(index)}
            >
              Remove
            </Button>
          </div>
        ))}
        {affiliations.fields.length < REPEATABLE_CAPS.affiliations ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={() => affiliations.append(emptyAffiliation())}
          >
            Add another affiliation
          </Button>
        ) : null}
      </div>
    </RepeatableItem>
  );
}
