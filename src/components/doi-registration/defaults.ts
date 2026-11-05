import { DEMO_PREFIX } from "./constants";
import type { DoiFormValues } from "./schema";

export function emptyNameIdentifier() {
  return {
    nameIdentifier: "",
    nameIdentifierScheme: "",
    schemeUri: "",
  };
}

export function emptyAffiliation() {
  return {
    name: "",
    affiliationIdentifier: "",
    affiliationIdentifierScheme: "",
    schemeUri: "",
  };
}

export type CreatorNameType = "Personal" | "Organizational" | "";

export function emptyCreator(nameType: CreatorNameType = "Personal") {
  return {
    name: "",
    givenName: "",
    familyName: "",
    nameType,
    nameIdentifiers: [emptyNameIdentifier()],
    affiliation: [] as ReturnType<typeof emptyAffiliation>[],
  };
}

export function emptyContributor(nameType: CreatorNameType = "Personal") {
  return {
    ...emptyCreator(nameType),
    contributorType: "",
  };
}

export function emptyTitle() {
  return { title: "", titleType: "", lang: "" };
}

export function emptySubject() {
  return {
    subject: "",
    subjectScheme: "",
    schemeUri: "",
    valueUri: "",
    classificationCode: "",
  };
}

export function emptyDate() {
  return { date: "", dateType: "", dateInformation: "" };
}

export function emptyRelatedIdentifier() {
  return {
    relatedIdentifier: "",
    relatedIdentifierType: "",
    relationType: "",
    relationTypeInformation: "",
    relatedMetadataScheme: "",
    schemeUri: "",
    schemeType: "",
    resourceTypeGeneral: "",
  };
}

export function emptyDescription() {
  return { description: "", descriptionType: "Abstract", lang: "" };
}

export function emptyGeoLocation() {
  return {
    geoLocationPlace: "",
    pointLongitude: "",
    pointLatitude: "",
    westBoundLongitude: "",
    eastBoundLongitude: "",
    southBoundLatitude: "",
    northBoundLatitude: "",
  };
}

export function emptyAlternateIdentifier() {
  return { alternateIdentifier: "", alternateIdentifierType: "" };
}

export function emptyRights() {
  return {
    rights: "",
    rightsUri: "",
    rightsIdentifier: "",
    rightsIdentifierScheme: "",
    schemeUri: "",
  };
}

export function emptyFundingReference() {
  return {
    funderName: "",
    funderIdentifier: "",
    funderIdentifierType: "",
    awardNumber: "",
    awardUri: "",
    awardTitle: "",
  };
}

export function emptyRelatedItem() {
  return {
    titles: [{ title: "" }],
    relatedItemType: "",
    relationType: "",
    relationTypeInformation: "",
    relatedItemIdentifier: "",
    relatedItemIdentifierType: "",
    volume: "",
    issue: "",
    number: "",
    publicationYear: "",
    creators: [] as ReturnType<typeof emptyCreator>[],
    contributors: [] as ReturnType<typeof emptyContributor>[],
  };
}

export function createEmptyDoiFormValues(): DoiFormValues {
  return {
    prefix: DEMO_PREFIX,
    suffix: "",
    state: "draft",
    url: "",
    creators: [],
    titles: [emptyTitle()],
    publisher: {
      name: "",
      publisherIdentifier: "",
      publisherIdentifierScheme: "",
      schemeUri: "",
    },
    publicationYear: "",
    types: {
      resourceTypeGeneral: "",
      resourceType: "",
    },
    subjects: [],
    contributors: [],
    dates: [],
    relatedIdentifiers: [],
    descriptions: [],
    geoLocations: [],
    language: "",
    alternateIdentifiers: [],
    rightsList: [],
    sizes: [],
    formats: [],
    version: "",
    fundingReferences: [],
    relatedItems: [],
  };
}

export function randomSuffix() {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 8; i += 1) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}
