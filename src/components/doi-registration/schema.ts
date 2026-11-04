import { z } from "zod";
import { MAX_MINT_FUTURE_OFFSET, RESOURCE_TYPE_GENERAL } from "./constants";

const optionalString = z.string();

const nameIdentifierSchema = z.object({
  nameIdentifier: optionalString,
  nameIdentifierScheme: optionalString,
  schemeUri: optionalString,
});

const affiliationSchema = z.object({
  name: optionalString,
  affiliationIdentifier: optionalString,
  affiliationIdentifierScheme: optionalString,
  schemeUri: optionalString,
});

const personLikeSchema = z.object({
  name: optionalString,
  givenName: optionalString,
  familyName: optionalString,
  nameType: optionalString,
  nameIdentifiers: z.array(nameIdentifierSchema),
  affiliation: z.array(affiliationSchema),
});

const creatorSchema = personLikeSchema;

const contributorSchema = personLikeSchema.extend({
  contributorType: optionalString,
});

const titleSchema = z.object({
  title: optionalString,
  titleType: optionalString,
  lang: optionalString,
});

const subjectSchema = z.object({
  subject: optionalString,
  subjectScheme: optionalString,
  schemeUri: optionalString,
  valueUri: optionalString,
  classificationCode: optionalString,
});

const dateSchema = z.object({
  date: optionalString,
  dateType: optionalString,
  dateInformation: optionalString,
});

const relatedIdentifierSchema = z.object({
  relatedIdentifier: optionalString,
  relatedIdentifierType: optionalString,
  relationType: optionalString,
  relationTypeInformation: optionalString,
  relatedMetadataScheme: optionalString,
  schemeUri: optionalString,
  schemeType: optionalString,
  resourceTypeGeneral: optionalString,
});

const descriptionSchema = z.object({
  description: optionalString,
  descriptionType: optionalString,
  lang: optionalString,
});

const geoLocationSchema = z.object({
  geoLocationPlace: optionalString,
  pointLongitude: optionalString,
  pointLatitude: optionalString,
  westBoundLongitude: optionalString,
  eastBoundLongitude: optionalString,
  southBoundLatitude: optionalString,
  northBoundLatitude: optionalString,
});

const alternateIdentifierSchema = z.object({
  alternateIdentifier: optionalString,
  alternateIdentifierType: optionalString,
});

const rightsSchema = z.object({
  rights: optionalString,
  rightsUri: optionalString,
  rightsIdentifier: optionalString,
  rightsIdentifierScheme: optionalString,
  schemeUri: optionalString,
});

const fundingReferenceSchema = z.object({
  funderName: optionalString,
  funderIdentifier: optionalString,
  funderIdentifierType: optionalString,
  awardNumber: optionalString,
  awardUri: optionalString,
  awardTitle: optionalString,
});

const relatedItemSchema = z.object({
  titles: z.array(z.object({ title: optionalString })),
  relatedItemType: optionalString,
  relationType: optionalString,
  relationTypeInformation: optionalString,
  relatedItemIdentifier: optionalString,
  relatedItemIdentifierType: optionalString,
  volume: optionalString,
  issue: optionalString,
  number: optionalString,
  publicationYear: optionalString,
  creators: z.array(creatorSchema),
  contributors: z.array(contributorSchema),
});

function isBlank(value: string | undefined | null) {
  return !value || value.trim() === "";
}

function isFilled(value: string | undefined | null) {
  return !isBlank(value);
}

function isValidUrl(value: string) {
  try {
    const url = new URL(value);
    return ["http:", "https:", "ftp:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function parseOptionalNumber(value: string) {
  if (isBlank(value)) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : Number.NaN;
}

const maxPublicationYear = new Date().getFullYear() + MAX_MINT_FUTURE_OFFSET;

function isValidYear(value: string) {
  if (!/^\d{4}$/.test(value)) return false;
  const year = Number(value);
  return year >= 1000 && year <= maxPublicationYear;
}

export const doiFormSchema = z
  .object({
    prefix: z.string().min(1, "Prefix is required"),
    suffix: z
      .string()
      .min(1, "The DOI suffix can't be blank.")
      .regex(
        /^[A-Za-z0-9][-._;()/:A-Za-z0-9]+$/,
        "The DOI suffix contains invalid characters.",
      ),
    state: z.enum(["draft", "registered", "findable"]),
    url: optionalString,
    creators: z.array(creatorSchema),
    titles: z.array(titleSchema),
    publisher: z.object({
      name: optionalString,
      publisherIdentifier: optionalString,
      publisherIdentifierScheme: optionalString,
      schemeUri: optionalString,
    }),
    publicationYear: optionalString,
    types: z.object({
      resourceTypeGeneral: optionalString,
      resourceType: optionalString,
    }),
    subjects: z.array(subjectSchema),
    contributors: z.array(contributorSchema),
    dates: z.array(dateSchema),
    relatedIdentifiers: z.array(relatedIdentifierSchema),
    descriptions: z.array(descriptionSchema),
    geoLocations: z.array(geoLocationSchema),
    language: optionalString,
    alternateIdentifiers: z.array(alternateIdentifierSchema),
    rightsList: z.array(rightsSchema),
    sizes: z.array(z.object({ size: optionalString })),
    formats: z.array(z.object({ format: optionalString })),
    version: optionalString,
    fundingReferences: z.array(fundingReferenceSchema),
    relatedItems: z.array(relatedItemSchema),
  })
  .superRefine((data, ctx) => {
    if (isFilled(data.language)) {
      if (!/^[a-zA-Z]{1,8}(-[a-zA-Z0-9]{1,8})*$/.test(data.language)) {
        ctx.addIssue({
          code: "custom",
          path: ["language"],
          message: "Must be a valid Language code.",
        });
      }
    }

    const isDraft = data.state === "draft";

    if (!isDraft) {
      if (isBlank(data.url)) {
        ctx.addIssue({
          code: "custom",
          path: ["url"],
          message: "Please enter a valid URL that the DOI should resolve to.",
        });
      } else if (!isValidUrl(data.url)) {
        ctx.addIssue({
          code: "custom",
          path: ["url"],
          message: "Please enter a valid URL that the DOI should resolve to.",
        });
      }

      if (isBlank(data.publisher.name)) {
        ctx.addIssue({
          code: "custom",
          path: ["publisher", "name"],
          message: "Publisher is required.",
        });
      }

      if (isBlank(data.publicationYear)) {
        ctx.addIssue({
          code: "custom",
          path: ["publicationYear"],
          message: `Must be a year between 1000 and ${maxPublicationYear}.`,
        });
      } else if (!isValidYear(data.publicationYear)) {
        ctx.addIssue({
          code: "custom",
          path: ["publicationYear"],
          message: `Must be a year between 1000 and ${maxPublicationYear}.`,
        });
      }

      if (isBlank(data.types.resourceTypeGeneral)) {
        ctx.addIssue({
          code: "custom",
          path: ["types", "resourceTypeGeneral"],
          message: "Resource Type General is required.",
        });
      } else if (
        !(RESOURCE_TYPE_GENERAL as readonly string[]).includes(
          data.types.resourceTypeGeneral,
        )
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["types", "resourceTypeGeneral"],
          message: "Select a valid Resource Type General.",
        });
      }

      const hasNamedCreator = data.creators.some((c) => isFilled(c.name));
      if (!hasNamedCreator) {
        ctx.addIssue({
          code: "custom",
          path: ["creators"],
          message: "At least one creator with a name is required.",
        });
      }

      const hasTitled = data.titles.some((t) => isFilled(t.title));
      if (!hasTitled) {
        ctx.addIssue({
          code: "custom",
          path: ["titles"],
          message: "At least one title is required.",
        });
      }
    }

    data.creators.forEach((creator, index) => {
      if (!isDraft && isBlank(creator.name) && data.creators.length === 1) {
        ctx.addIssue({
          code: "custom",
          path: ["creators", index, "name"],
          message: "Creator name is required.",
        });
      }
    });

    data.contributors.forEach((contributor, index) => {
      if (isFilled(contributor.name) && isBlank(contributor.contributorType)) {
        ctx.addIssue({
          code: "custom",
          path: ["contributors", index, "contributorType"],
          message: "Contributors must include a contributor type",
        });
      }
    });

    data.dates.forEach((date, index) => {
      if (isFilled(date.date) && isBlank(date.dateType)) {
        ctx.addIssue({
          code: "custom",
          path: ["dates", index, "dateType"],
          message: "Date type must be included when adding a Date",
        });
      }
      if (!isDraft && isFilled(date.dateType) && isBlank(date.date)) {
        ctx.addIssue({
          code: "custom",
          path: ["dates", index, "date"],
          message: "Date must be included when adding a Date",
        });
      }
    });

    data.relatedIdentifiers.forEach((related, index) => {
      if (isFilled(related.schemeUri) && !isValidUrl(related.schemeUri)) {
        ctx.addIssue({
          code: "custom",
          path: ["relatedIdentifiers", index, "schemeUri"],
          message: "Related Identifier scheme URI has to be a valid URI",
        });
      }

      if (isDraft || isBlank(related.relatedIdentifier)) return;

      if (isBlank(related.relatedIdentifierType)) {
        ctx.addIssue({
          code: "custom",
          path: ["relatedIdentifiers", index, "relatedIdentifierType"],
          message:
            "Please enter a Related Identifier Type for the Related Identifier.",
        });
      }
      if (isBlank(related.relationType)) {
        ctx.addIssue({
          code: "custom",
          path: ["relatedIdentifiers", index, "relationType"],
          message: "Please enter a Relation Type for the Related Identifier.",
        });
      }
      if (
        ["HasMetadata", "IsMetadataFor"].includes(related.relationType ?? "") &&
        isBlank(related.resourceTypeGeneral)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["relatedIdentifiers", index, "resourceTypeGeneral"],
          message:
            "Please enter a Resource Type for the Related Identifier Metadata.",
        });
      }
    });

    data.geoLocations.forEach((geo, index) => {
      const lat = parseOptionalNumber(geo.pointLatitude);
      const lon = parseOptionalNumber(geo.pointLongitude);

      if (lat !== null) {
        if (Number.isNaN(lat) || lat < -90 || lat > 90) {
          ctx.addIssue({
            code: "custom",
            path: ["geoLocations", index, "pointLatitude"],
            message: "Domain: -90.00 ≤ pointLatitude ≤ 90.00 ",
          });
        }
      }
      if (lon !== null) {
        if (Number.isNaN(lon) || lon < -180 || lon > 180) {
          ctx.addIssue({
            code: "custom",
            path: ["geoLocations", index, "pointLongitude"],
            message: "Domain: -180.00 ≤ pointLongitude ≤ 180.00 ",
          });
        }
      }
      if (lat !== null && lon === null) {
        ctx.addIssue({
          code: "custom",
          path: ["geoLocations", index, "pointLongitude"],
          message:
            "Point Longitude must be included if you input a GeoLocation Point.",
        });
      }
      if (lon !== null && lat === null) {
        ctx.addIssue({
          code: "custom",
          path: ["geoLocations", index, "pointLatitude"],
          message:
            "Point Latitude must be included if you input a GeoLocation Point.",
        });
      }

      const west = parseOptionalNumber(geo.westBoundLongitude);
      const east = parseOptionalNumber(geo.eastBoundLongitude);
      const south = parseOptionalNumber(geo.southBoundLatitude);
      const north = parseOptionalNumber(geo.northBoundLatitude);
      const boxValues = [west, east, south, north];
      const anyBox = boxValues.some((v) => v !== null);
      if (anyBox) {
        for (const [value, path, min, max, label] of [
          [west, "westBoundLongitude", -180, 180, "westBoundLongitude"],
          [east, "eastBoundLongitude", -180, 180, "eastBoundLongitude"],
          [south, "southBoundLatitude", -90, 90, "southBoundLatitude"],
          [north, "northBoundLatitude", -90, 90, "northBoundLatitude"],
        ] as const) {
          if (value === null) {
            ctx.addIssue({
              code: "custom",
              path: ["geoLocations", index, path],
              message: `${label} must be included when specifying a GeoLocation Box.`,
            });
          } else if (Number.isNaN(value) || value < min || value > max) {
            ctx.addIssue({
              code: "custom",
              path: ["geoLocations", index, path],
              message: `Domain: ${min} ≤ ${label} ≤ ${max}`,
            });
          }
        }
      }
    });

    data.rightsList.forEach((rights, index) => {
      if (isFilled(rights.rightsUri) && !isValidUrl(rights.rightsUri)) {
        ctx.addIssue({
          code: "custom",
          path: ["rightsList", index, "rightsUri"],
          message: "Please enter a valid URI",
        });
      }
    });

    data.alternateIdentifiers.forEach((alt, index) => {
      if (
        isFilled(alt.alternateIdentifierType) &&
        isBlank(alt.alternateIdentifier)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["alternateIdentifiers", index, "alternateIdentifier"],
          message: "Alternate Identifier is required when a type is provided.",
        });
      }
    });

    data.fundingReferences.forEach((funding, index) => {
      const anyFilled = [
        funding.funderName,
        funding.funderIdentifier,
        funding.funderIdentifierType,
        funding.awardNumber,
        funding.awardUri,
        funding.awardTitle,
      ].some(isFilled);

      if (!isDraft && anyFilled && isBlank(funding.funderName)) {
        ctx.addIssue({
          code: "custom",
          path: ["fundingReferences", index, "funderName"],
          message:
            "Funder Name must be included if you input a funderIdentifier.",
        });
      }
      if (isFilled(funding.awardUri) && !isValidUrl(funding.awardUri)) {
        ctx.addIssue({
          code: "custom",
          path: ["fundingReferences", index, "awardUri"],
          message: "Please enter a valid URI",
        });
      }
    });

    data.relatedItems.forEach((item, index) => {
      const title = item.titles[0]?.title ?? "";
      const anyCore = [title, item.relatedItemType, item.relationType].some(
        isFilled,
      );

      if (isDraft || !anyCore) {
        // still validate nested contributors when name present
      } else {
        if (isBlank(title)) {
          ctx.addIssue({
            code: "custom",
            path: ["relatedItems", index, "titles", 0, "title"],
            message: "Related Item must have a Title",
          });
        }
        if (isBlank(item.relatedItemType)) {
          ctx.addIssue({
            code: "custom",
            path: ["relatedItems", index, "relatedItemType"],
            message: "Please enter a Related Item Type for the Related Item.",
          });
        }
        if (isBlank(item.relationType)) {
          ctx.addIssue({
            code: "custom",
            path: ["relatedItems", index, "relationType"],
            message: "Please enter a Relation Type for the Related Item.",
          });
        }
        if (
          isFilled(item.publicationYear) &&
          !isValidYear(item.publicationYear)
        ) {
          ctx.addIssue({
            code: "custom",
            path: ["relatedItems", index, "publicationYear"],
            message: `Must be a year between 1000 and ${maxPublicationYear}.`,
          });
        }
      }

      item.contributors.forEach((contributor, cIndex) => {
        if (
          isFilled(contributor.name) &&
          isBlank(contributor.contributorType)
        ) {
          ctx.addIssue({
            code: "custom",
            path: [
              "relatedItems",
              index,
              "contributors",
              cIndex,
              "contributorType",
            ],
            message: "Contributors must include a contributor type",
          });
        }
      });
    });
  });

export type DoiFormValues = z.infer<typeof doiFormSchema>;

export function collectErrorPaths(
  errors: Record<string, unknown>,
  prefix = "",
): string[] {
  const paths: string[] = [];
  for (const [key, value] of Object.entries(errors)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (
      value &&
      typeof value === "object" &&
      "message" in value &&
      typeof (value as { message?: unknown }).message === "string"
    ) {
      paths.push(path);
    } else if (value && typeof value === "object") {
      paths.push(...collectErrorPaths(value as Record<string, unknown>, path));
    }
  }
  return paths;
}
