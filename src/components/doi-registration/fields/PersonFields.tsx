"use client";

import { Building2, CircleHelp, User } from "lucide-react";
import { useEffect } from "react";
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

function CreatorTypeBadge({ nameType }: { nameType: string }) {
  if (nameType === "Personal") {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-datacite-blue-dark">
        <User className="size-4" aria-hidden />
        Person
      </span>
    );
  }
  if (nameType === "Organizational") {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-datacite-blue-dark">
        <Building2 className="size-4" aria-hidden />
        Organization
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-datacite-blue-dark">
      <CircleHelp className="size-4" aria-hidden />
      Creator
    </span>
  );
}

type PersonFieldsProps = {
  basePath:
    | `creators.${number}`
    | `contributors.${number}`
    | `relatedItems.${number}.creators.${number}`
    | `relatedItems.${number}.contributors.${number}`;
  showContributorType?: boolean;
  /** Creators use fixed mode; contributors keep radios. */
  nameTypeMode?: "radios" | "fixed";
  onRemove?: () => void;
};

export function PersonFields({
  basePath,
  showContributorType,
  nameTypeMode = "radios",
  onRemove,
}: PersonFieldsProps) {
  const form = useDoiForm();
  const { register, watch, setValue, formState } = form;
  const nameType = watch(`${basePath}.nameType` as FieldPath<DoiFormValues>);
  const isPersonal = nameType === "Personal";
  const isFixed = nameTypeMode === "fixed";

  const {
    fields: nameIdentifierFields,
    append: appendNameIdentifier,
    remove: removeNameIdentifier,
  } = useFieldArray({
    control: form.control,
    name: `${basePath}.nameIdentifiers` as never,
  });
  const {
    fields: affiliationFields,
    append: appendAffiliation,
    remove: removeAffiliation,
    replace: replaceAffiliations,
  } = useFieldArray({
    control: form.control,
    name: `${basePath}.affiliation` as never,
  });

  useEffect(() => {
    if (nameIdentifierFields.length === 0) {
      appendNameIdentifier(emptyNameIdentifier());
    }
  }, [nameIdentifierFields.length, appendNameIdentifier]);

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
    <RepeatableItem className="p-3" onRemove={onRemove}>
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {isFixed ? (
            <CreatorTypeBadge nameType={String(nameType ?? "")} />
          ) : (
            <fieldset className="flex flex-wrap gap-3">
              <legend className="sr-only">Name type</legend>
              {(
                [
                  ["Personal", "Person"],
                  ["Organizational", "Organization"],
                  ["", "Unknown"],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={label}
                  className="flex items-center gap-1.5 text-sm"
                >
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
          )}

          {showContributorType ? (
            <FormField
              label="Contributor Type"
              required
              className="min-w-[12rem] flex-1"
              error={fieldError(
                formState.errors,
                `${basePath}.contributorType`,
              )}
            >
              <Select
                {...register(
                  `${basePath}.contributorType` as FieldPath<DoiFormValues>,
                )}
              >
                <option value="">Select type</option>
                {CONTRIBUTOR_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </FormField>
          ) : null}
        </div>

        {isPersonal ? (
          <div className="grid gap-3 sm:grid-cols-3">
            <FormField label="Given Name">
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
            <FormField label="Family Name">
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
            <FormField
              label="Name"
              required
              error={fieldError(formState.errors, `${basePath}.name`)}
            >
              <Input {...register(namePath)} placeholder="Name" readOnly />
            </FormField>
          </div>
        ) : (
          <FormField
            label="Name"
            required
            error={fieldError(formState.errors, `${basePath}.name`)}
          >
            <Input
              {...register(namePath)}
              placeholder={
                nameType === "Organizational" ? "Organization name" : "Name"
              }
            />
          </FormField>
        )}

        <div className="rounded-md border border-dashed border-border/80 bg-muted/30 px-2.5 py-2">
          <div className="mb-1.5">
            <span className="text-xs font-medium text-muted-foreground">
              Creator identifiers
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            {nameIdentifierFields.map((field, index) => (
              <div key={field.id} className="flex gap-1.5">
                <Input
                  className="h-8 text-sm"
                  {...register(
                    `${basePath}.nameIdentifiers.${index}.nameIdentifier` as FieldPath<DoiFormValues>,
                  )}
                  placeholder="ORCID, ROR, or ISNI URL"
                />
                {nameIdentifierFields.length > 1 ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-8 shrink-0 text-xs text-muted-foreground"
                    onClick={() => removeNameIdentifier(index)}
                  >
                    Remove
                  </Button>
                ) : null}
              </div>
            ))}
            {nameIdentifierFields.length < REPEATABLE_CAPS.nameIdentifiers ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-auto w-fit px-0 text-xs text-muted-foreground"
                onClick={() => appendNameIdentifier(emptyNameIdentifier())}
              >
                + Another creator identifier
              </Button>
            ) : null}
          </div>
        </div>

        {affiliationFields.length > 0 ? (
          <div className="rounded-md border border-dashed border-border/80 bg-muted/30 px-2.5 py-2">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Affiliations
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-auto px-0 text-xs text-muted-foreground"
                onClick={() => replaceAffiliations([])}
              >
                Remove
              </Button>
            </div>
            <div className="flex flex-col gap-1.5">
              {affiliationFields.map((field, index) => (
                <div key={field.id} className="flex gap-1.5">
                  <Input
                    className="h-8 text-sm"
                    {...register(
                      `${basePath}.affiliation.${index}.name` as FieldPath<DoiFormValues>,
                    )}
                    placeholder="Affiliation name"
                  />
                  {affiliationFields.length > 1 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 shrink-0 text-xs text-muted-foreground"
                      onClick={() => removeAffiliation(index)}
                    >
                      Remove
                    </Button>
                  ) : null}
                </div>
              ))}
              {affiliationFields.length < REPEATABLE_CAPS.affiliations ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-auto w-fit px-0 text-xs text-muted-foreground"
                  onClick={() => appendAffiliation(emptyAffiliation())}
                >
                  + Another affiliation
                </Button>
              ) : null}
            </div>
          </div>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-auto w-fit px-0 text-xs text-muted-foreground"
            onClick={() => appendAffiliation(emptyAffiliation())}
          >
            + Affiliation
          </Button>
        )}
      </div>
    </RepeatableItem>
  );
}
