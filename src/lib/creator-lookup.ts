export type CreatorLookupResult = {
  nameType: "Personal" | "Organizational";
  name: string;
  givenName: string;
  familyName: string;
  nameIdentifier: string;
  nameIdentifierScheme: "ORCID" | "ROR";
  schemeUri: string;
};

const ORCID_RE =
  /^(?:https?:\/\/orcid\.org\/)?(\d{4}-\d{4}-\d{4}-\d{3}[\dX])$/i;
const ROR_RE = /^(?:https?:\/\/ror\.org\/)?(0[a-z0-9]{6}\d{2})$/i;

export function parseCreatorIdentifier(
  raw: string,
): { kind: "ORCID" | "ROR"; id: string; url: string } | null {
  const value = raw.trim();
  if (!value) return null;

  const orcid = value.match(ORCID_RE);
  if (orcid) {
    const normalized = orcid[1].replace(/x$/i, "X");
    return {
      kind: "ORCID",
      id: normalized,
      url: `https://orcid.org/${normalized}`,
    };
  }

  const ror = value.match(ROR_RE);
  if (ror) {
    const id = ror[1].toLowerCase();
    return {
      kind: "ROR",
      id,
      url: `https://ror.org/${id}`,
    };
  }

  return null;
}

type OrcidPersonResponse = {
  name?: {
    "given-names"?: { value?: string } | null;
    "family-name"?: { value?: string } | null;
  } | null;
};

type RorOrganizationResponse = {
  id?: string;
  name?: string;
  names?: Array<{ value?: string; types?: string[] }>;
};

export async function fetchOrcidPerson(
  id: string,
): Promise<CreatorLookupResult> {
  const response = await fetch(
    `https://pub.orcid.org/v3.0/${id}/personal-details`,
    {
      headers: {
        Accept: "application/vnd.orcid+json",
      },
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) {
    throw new Error("ORCID profile not found.");
  }

  const data = (await response.json()) as OrcidPersonResponse;
  const givenName = data.name?.["given-names"]?.value?.trim() ?? "";
  const familyName = data.name?.["family-name"]?.value?.trim() ?? "";
  const name = [givenName, familyName].filter(Boolean).join(" ");

  if (!name) {
    throw new Error("ORCID profile has no name.");
  }

  return {
    nameType: "Personal",
    name,
    givenName,
    familyName,
    nameIdentifier: `https://orcid.org/${id}`,
    nameIdentifierScheme: "ORCID",
    schemeUri: "https://orcid.org",
  };
}

export async function fetchRorOrganization(
  id: string,
): Promise<CreatorLookupResult> {
  const response = await fetch(`https://api.ror.org/organizations/${id}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("ROR organization not found.");
  }

  const data = (await response.json()) as RorOrganizationResponse;
  const fromNames = data.names?.find((entry) =>
    entry.types?.includes("ror_display"),
  )?.value;
  const name = (fromNames || data.name || "").trim();

  if (!name) {
    throw new Error("ROR organization has no name.");
  }

  return {
    nameType: "Organizational",
    name,
    givenName: "",
    familyName: "",
    nameIdentifier: data.id || `https://ror.org/${id}`,
    nameIdentifierScheme: "ROR",
    schemeUri: "https://ror.org",
  };
}

export async function lookupCreatorIdentifier(
  raw: string,
): Promise<CreatorLookupResult> {
  const parsed = parseCreatorIdentifier(raw);
  if (!parsed) {
    throw new Error(
      "Enter a valid ORCID (e.g. 0000-0002-1825-0097) or ROR (e.g. https://ror.org/05x6q9q65).",
    );
  }

  if (parsed.kind === "ORCID") {
    return fetchOrcidPerson(parsed.id);
  }

  return fetchRorOrganization(parsed.id);
}
