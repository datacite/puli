import { RESOURCE_TYPE_GENERAL } from "./constants";

const STANDARD_RESOURCE_OUTPUTS = RESOURCE_TYPE_GENERAL.filter(
  (type) => type !== "Other",
);

export { STANDARD_RESOURCE_OUTPUTS };

/**
 * Maps the user-facing Resource Output value into Kernel-4 fields.
 * Known list values → resourceTypeGeneral only.
 * Anything else → resourceTypeGeneral = Other, resourceType = custom value.
 */
export function mapResourceOutputToTypes(raw: string): {
  resourceTypeGeneral: string;
  resourceType: string;
} {
  const value = raw.trim();
  if (!value) {
    return { resourceTypeGeneral: "", resourceType: "" };
  }

  const match = STANDARD_RESOURCE_OUTPUTS.find(
    (type) => type.toLowerCase() === value.toLowerCase(),
  );
  if (match) {
    return { resourceTypeGeneral: match, resourceType: "" };
  }

  if (value.toLowerCase() === "other") {
    return { resourceTypeGeneral: "Other", resourceType: "" };
  }

  return { resourceTypeGeneral: "Other", resourceType: value };
}

/** Reconstruct the user-facing Resource Output value from Kernel-4 fields. */
export function displayResourceOutput(
  resourceTypeGeneral: string,
  resourceType: string,
): string {
  if (resourceTypeGeneral === "Other" && resourceType.trim()) {
    return resourceType;
  }
  return resourceTypeGeneral;
}

/** Ensure submitted values follow the Resource Output mapping rules. */
export function normalizeResourceTypes<
  T extends {
    types: { resourceTypeGeneral: string; resourceType: string };
  },
>(values: T): T {
  const display = displayResourceOutput(
    values.types.resourceTypeGeneral,
    values.types.resourceType,
  );
  return {
    ...values,
    types: {
      ...values.types,
      ...mapResourceOutputToTypes(display),
    },
  };
}
