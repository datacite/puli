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
      description="Spatial region or named place where the data was gathered or about which the resource is focused."
      count={fields.length}
      max={REPEATABLE_CAPS.geoLocations}
      emptyLabel="Add Geolocation"
      addLabel="Add another geolocation"
      onAdd={() => append(emptyGeoLocation())}
      showItems={show}
      onToggleShow={() => setShow((v) => !v)}
    >
      {fields.map((field, index) => (
        <RepeatableItem key={field.id} onRemove={() => remove(index)}>
          <FormField
            label="Geolocation Place"
            description="Description of a geographic location."
          >
            <Input
              {...register(`geoLocations.${index}.geoLocationPlace`)}
              placeholder="Geolocation Place"
            />
          </FormField>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">Geolocation Point</p>
            <p className="text-sm text-muted-foreground">
              A point location in space. A point contains a single
              longitude-latitude pair.{" "}
              <DocLink href={DOC_LINKS.geoPoint}>More …</DocLink>
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                label="Longitude"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.pointLongitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.pointLongitude`)}
                  placeholder="Point Longitude"
                />
              </FormField>
              <FormField
                label="Latitude"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.pointLatitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.pointLatitude`)}
                  placeholder="Point Latitude"
                />
              </FormField>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">Geolocation Box</p>
            <p className="text-sm text-muted-foreground">
              The spatial limits of a box. A box is defined by two geographic
              points. Left low corner and right upper corner. Each point is
              defined by its longitude and latitude.{" "}
              <DocLink href={DOC_LINKS.geoBox}>More …</DocLink>
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                label="West Bound Longitude"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.westBoundLongitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.westBoundLongitude`)}
                  placeholder="West Longitude"
                />
              </FormField>
              <FormField
                label="East Bound Longitude"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.eastBoundLongitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.eastBoundLongitude`)}
                  placeholder="East Longitude"
                />
              </FormField>
              <FormField
                label="South Bound Latitude"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.southBoundLatitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.southBoundLatitude`)}
                  placeholder="South Latitude"
                />
              </FormField>
              <FormField
                label="North Bound Latitude"
                error={fieldError(
                  formState.errors,
                  `geoLocations.${index}.northBoundLatitude`,
                )}
              >
                <Input
                  {...register(`geoLocations.${index}.northBoundLatitude`)}
                  placeholder="North Latitude"
                />
              </FormField>
            </div>
          </div>
        </RepeatableItem>
      ))}
    </RepeatableList>
  );
}
