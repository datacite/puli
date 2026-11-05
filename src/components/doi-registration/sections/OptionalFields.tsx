"use client";

import { FormSection } from "@/components/datacite/FormSection";
import { AlternateIdentifiersFields } from "../fields/AlternateIdentifiersFields";
import { FundingReferencesFields } from "../fields/FundingReferencesFields";
import {
  LanguageFields,
  VersionField,
} from "../fields/LanguageFields";
import { RelatedItemsFields } from "../fields/RelatedItemsFields";
import { RightsFields } from "../fields/RightsFields";
import { SizesFormatsVersionFields } from "../fields/SizesFormatsVersionFields";
import { ResourceTypeFields } from "../fields/TypesFields";

export function OptionalFields() {
  return (
    <FormSection
      id="additional-metadata"
      title="Additional Metadata"
      defaultOpen={false}
    >
      <ResourceTypeFields />
      <LanguageFields />
      <VersionField />
      <AlternateIdentifiersFields />
      <RightsFields />
      <SizesFormatsVersionFields />
      <FundingReferencesFields />
      <RelatedItemsFields />
    </FormSection>
  );
}
