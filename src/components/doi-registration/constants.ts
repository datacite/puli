export const DEMO_PREFIX = "10.1234";
export const MAX_MINT_FUTURE_OFFSET = 5;

export const DOI_STATES = [
  {
    value: "draft",
    label: "Draft",
    description:
      "the DOI is not yet registered in the global Handle System, does not need to have valid metadata or a URL, and can be deleted",
  },
  {
    value: "registered",
    label: "Registered",
    description:
      "the DOI is registered in the global Handle System, but its metadata is not publicly available",
  },
  {
    value: "findable",
    label: "Findable",
    description:
      "the DOI is registered in the global Handle System and its metadata is publicly available",
  },
] as const;

export const RESOURCE_TYPE_GENERAL = [
  "Audiovisual",
  "Award",
  "Book",
  "BookChapter",
  "Collection",
  "ComputationalNotebook",
  "ConferencePaper",
  "ConferenceProceeding",
  "DataPaper",
  "Dataset",
  "Dissertation",
  "Event",
  "Image",
  "Instrument",
  "InteractiveResource",
  "Journal",
  "JournalArticle",
  "Model",
  "OutputManagementPlan",
  "PeerReview",
  "PhysicalObject",
  "Poster",
  "Preprint",
  "Presentation",
  "Project",
  "Report",
  "Service",
  "Software",
  "Sound",
  "Standard",
  "StudyRegistration",
  "Text",
  "Workflow",
  "Other",
] as const;

export const NAME_TYPES = ["Personal", "Organizational", ""] as const;

export const CONTRIBUTOR_TYPES = [
  "ContactPerson",
  "DataCollector",
  "DataCurator",
  "DataManager",
  "Distributor",
  "Editor",
  "HostingInstitution",
  "Producer",
  "ProjectLeader",
  "ProjectManager",
  "ProjectMember",
  "RegistrationAgency",
  "RegistrationAuthority",
  "RelatedPerson",
  "Researcher",
  "ResearchGroup",
  "RightsHolder",
  "Sponsor",
  "Supervisor",
  "Translator",
  "WorkPackageLeader",
  "Other",
] as const;

export const DATE_TYPES = [
  "Accepted",
  "Available",
  "Copyrighted",
  "Collected",
  "Coverage",
  "Created",
  "Issued",
  "Submitted",
  "Updated",
  "Valid",
  "Withdrawn",
  "Other",
] as const;

export const DESCRIPTION_TYPES = [
  "Abstract",
  "Methods",
  "SeriesInformation",
  "TableOfContents",
  "TechnicalInfo",
  "Other",
] as const;

export const TITLE_TYPES = [
  "AlternativeTitle",
  "Subtitle",
  "TranslatedTitle",
  "Other",
] as const;

export const RELATION_TYPES = [
  "IsCitedBy",
  "Cites",
  "IsSupplementTo",
  "IsSupplementedBy",
  "IsContinuedBy",
  "Continues",
  "IsDescribedBy",
  "Describes",
  "HasMetadata",
  "IsMetadataFor",
  "HasVersion",
  "IsVersionOf",
  "IsNewVersionOf",
  "IsPreviousVersionOf",
  "IsPartOf",
  "HasPart",
  "IsPublishedIn",
  "IsReferencedBy",
  "References",
  "IsDocumentedBy",
  "Documents",
  "IsCompiledBy",
  "Compiles",
  "IsVariantFormOf",
  "IsOriginalFormOf",
  "IsIdenticalTo",
  "IsReviewedBy",
  "Reviews",
  "IsDerivedFrom",
  "IsSourceOf",
  "IsRequiredBy",
  "Requires",
  "IsObsoletedBy",
  "Obsoletes",
  "IsCollectedBy",
  "Collects",
  "IsTranslationOf",
  "HasTranslation",
  "Other",
] as const;

export const RELATED_IDENTIFIER_TYPES = [
  "ARK",
  "arXiv",
  "bibcode",
  "CSTR",
  "DOI",
  "EAN13",
  "EISSN",
  "Handle",
  "IGSN",
  "ISBN",
  "ISSN",
  "ISTC",
  "LISSN",
  "LSID",
  "PMID",
  "PURL",
  "RAiD",
  "RRID",
  "SWHID",
  "UPC",
  "URL",
  "URN",
  "w3id",
] as const;

export const FUNDER_IDENTIFIER_TYPES = [
  "Crossref Funder ID",
  "GRID",
  "ISNI",
  "ROR",
  "Other",
] as const;

export const REPEATABLE_CAPS = {
  creators: 25,
  titles: 25,
  subjects: 25,
  contributors: 25,
  dates: 25,
  relatedIdentifiers: 25,
  descriptions: 25,
  geoLocations: 25,
  alternateIdentifiers: 25,
  rightsList: 25,
  sizes: 25,
  formats: 25,
  fundingReferences: 25,
  relatedItems: 25,
  nameIdentifiers: 3,
  affiliations: 25,
} as const;

export const DOC_LINKS = {
  createForm: "https://support.datacite.org/docs/fabrica-create-doi-form",
  doiStates: "https://support.datacite.org/docs/doi-states",
  oecdFos: "https://web-archive.oecd.org/2012-06-15/138575-38235147.pdf",
  relatedIdentifierTypes:
    "https://datacite-metadata-schema.readthedocs.io/en/4/appendices/appendix-1/relatedIdentifierType",
  geoPoint:
    "https://support.datacite.org/docs/schema-optional-properties-v43#section-18-1-geo-location-point",
  geoBox:
    "https://support.datacite.org/docs/schema-optional-properties-v43#section-18-2-geo-location-box",
  spdx: "https://spdx.org",
  ianaMediaTypes:
    "https://www.iana.org/assignments/media-types/media-types.xhtml",
  crossrefFunders: "https://www.crossref.org/services/funder-registry/",
  awardUriExample: "https://www.moore.org/grants/list/GBMF3859.01",
} as const;
