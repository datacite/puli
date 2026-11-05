"use client";

import { FormSection } from "@/components/datacite/FormSection";
import { CreatorsFields } from "../fields/CreatorsFields";
import {
  DoiField,
  DoiStateFields,
  UrlField,
} from "../fields/DoiIdentityFields";
import { PublisherFields } from "../fields/PublisherFields";
import { TitlesFields } from "../fields/TitlesFields";
import {
  PublicationYearField,
  ResourceObjectFields,
} from "../fields/TypesFields";

export function RequiredFields() {
  return (
    <>
      <FormSection title="DOI" collapsible={false}>
        <DoiField />
        <DoiStateFields />
      </FormSection>

      <FormSection title="Mandatory Metadata">
        <div className="rounded-lg border border-border bg-background p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-4">
            <UrlField />
            <div className="border-t border-border pt-4">
              <ResourceObjectFields />
            </div>
            <div className="grid items-start gap-4 border-t border-border pt-4 sm:grid-cols-2">
              <PublisherFields />
              <PublicationYearField />
            </div>
          </div>
        </div>

        <TitlesFields />
        <CreatorsFields />
      </FormSection>
    </>
  );
}
