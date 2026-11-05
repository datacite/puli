"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { DocLink } from "@/components/datacite/DocLink";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { DOC_LINKS, REPEATABLE_CAPS } from "../constants";
import { emptyGeoLocation } from "../defaults";
import { fieldError, useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function GeoLocationsFields() {
  const form = useDoiForm();
  const { register, formState } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "geoLocations",
  });
  const [show, setShow] = useState(true);

  return (
    <RepeatableList
      title="Geolocations"
      description={
        <>
          Spatial region or named place.{" "}
          <DocLink href={DOC_LINKS.geoPoint}>Point</DocLink>
          {" · "}
          <DocLink href={DOC_LINKS.geoBox}>Box</DocLink>
        </>
      }
      count={fields.length}
      max={REPEATABLE_CAPS.geoLocations}
      emptyLabel="Add Geolocation"
      addLabel="Add another geolocation"
      onAdd={() => append(emptyGeoLocation())}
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
            <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr_1fr]">
              <FormField label="Place">
                <Input
                  {...register(`geoLocations.${index}.geoLocationPlace`)}
                  placeholder="Geolocation place"
                />
              </FormField>
              <FormField
                label="Point Lon"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.pointLongitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.pointLongitude`)}
                  placeholder="Longitude"
                />
              </FormField>
              <FormField
                label="Point Lat"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.pointLatitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.pointLatitude`)}
                  placeholder="Latitude"
                />
              </FormField>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <FormField
                label="West"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.westBoundLongitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.westBoundLongitude`)}
                  placeholder="West"
                />
              </FormField>
              <FormField
                label="East"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.eastBoundLongitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.eastBoundLongitude`)}
                  placeholder="East"
                />
              </FormField>
              <FormField
                label="South"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.southBoundLatitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.southBoundLatitude`)}
                  placeholder="South"
                />
              </FormField>
              <FormField
                label="North"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.northBoundLatitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.northBoundLatitude`)}
                  placeholder="North"
                />
              </FormField>
            </div>
          </div>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
