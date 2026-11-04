"use client";

import { FormSection } from "@/components/datacite/FormSection";
import { AlternateIdentifiersFields } from "../fields/AlternateIdentifiersFields";
import { FundingReferencesFields } from "../fields/FundingReferencesFields";
import { LanguageFields } from "../fields/LanguageFields";
import { RelatedItemsFields } from "../fields/RelatedItemsFields";
import { RightsFields } from "../fields/RightsFields";
import { SizesFormatsVersionFields } from "../fields/SizesFormatsVersionFields";

export function OptionalFields() {
  return (
    <FormSection title="Additional Metadata" defaultOpen={false}>
      <LanguageFields />
      <AlternateIdentifiersFields />
      <RightsFields />
      <SizesFormatsVersionFields />
      <FundingReferencesFields />
      <RelatedItemsFields />
    </FormSection>
  );
}
