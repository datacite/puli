"use client";

import { FormSection } from "@/components/datacite/FormSection";
import { ContributorsFields } from "../fields/ContributorsFields";
import { DatesFields } from "../fields/DatesFields";
import { DescriptionsFields } from "../fields/DescriptionsFields";
import { GeoLocationsFields } from "../fields/GeoLocationsFields";
import { RelatedIdentifiersFields } from "../fields/RelatedIdentifiersFields";
import { SubjectsFields } from "../fields/SubjectsFields";

export function RecommendedFields() {
  return (
    <FormSection title="High Impact Metadata">
      <SubjectsFields />
      <ContributorsFields />
      <DatesFields />
      <RelatedIdentifiersFields />
      <DescriptionsFields />
      <GeoLocationsFields />
    </FormSection>
  );
}
