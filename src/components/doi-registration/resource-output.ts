import { RESOURCE_TYPE_GENERAL } from "./constants";

/** Controlled vocabulary options for Object Type (resourceTypeGeneral). */
export const RESOURCE_OBJECT_OPTIONS = [...RESOURCE_TYPE_GENERAL];

/**
 * Maps an Object Type selection into resourceTypeGeneral.
 * Known list values (including Other) are stored as-is.
 * Anything else → Other (free-text detail belongs in Resource Type).
 */
export function mapResourceObjectToGeneral(raw: string): string {
  const value = raw.trim();
  if (!value) return "";

  const match = RESOURCE_OBJECT_OPTIONS.find(
    (type) => type.toLowerCase() === value.toLowerCase(),
  );
  if (match) return match;

  return "Other";
}

/** @deprecated Prefer mapResourceObjectToGeneral — kept for submit normalize. */
export function mapResourceOutputToTypes(raw: string): {
  resourceTypeGeneral: string;
  resourceType: string;
} {
  return {
    resourceTypeGeneral: mapResourceObjectToGeneral(raw),
    resourceType: "",
  };
}

export function displayResourceObject(resourceTypeGeneral: string): string {
  return resourceTypeGeneral;
}

/** Reconstruct display from Kernel-4 fields (legacy helper). */
export function displayResourceOutput(
  resourceTypeGeneral: string,
  _resourceType: string,
): string {
  return displayResourceObject(resourceTypeGeneral);
}

/**
 * Ensure resourceTypeGeneral is a known vocabulary value.
 * Does not overwrite the separate Resource Type free-text field.
 */
export function normalizeResourceTypes<
  T extends {
    types: { resourceTypeGeneral: string; resourceType: string };
  },
>(values: T): T {
  const general = mapResourceObjectToGeneral(values.types.resourceTypeGeneral);
  return {
    ...values,
    types: {
      ...values.types,
      resourceTypeGeneral: general,
    },
  };
}
