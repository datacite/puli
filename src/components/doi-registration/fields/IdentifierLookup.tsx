"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CreatorLookupResult } from "@/lib/creator-lookup";
import { emptyCreator, emptyNameIdentifier } from "../defaults";

export function personFromLookup(result: CreatorLookupResult) {
  return {
    ...emptyCreator(result.nameType),
    name: result.name,
    givenName: result.givenName,
    familyName: result.familyName,
    nameIdentifiers: [
      {
        ...emptyNameIdentifier(),
        nameIdentifier: result.nameIdentifier,
        nameIdentifierScheme: result.nameIdentifierScheme,
        schemeUri: result.schemeUri,
      },
    ],
  };
}

export function IdentifierLookup({
  disabled,
  onResolved,
  ariaLabel = "Look up by ORCID or ROR",
}: {
  disabled?: boolean;
  onResolved: (result: CreatorLookupResult) => void;
  ariaLabel?: string;
}) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  const lookup = async () => {
    const query = value.trim();
    if (!query || loading || disabled) return;

    setLoading(true);
    try {
      const response = await fetch(
        `/api/creator-lookup?q=${encodeURIComponent(query)}`,
      );
      const payload = (await response.json()) as
        | CreatorLookupResult
        | { error?: string };

      if (!response.ok || !("nameType" in payload)) {
        throw new Error(
          "error" in payload && payload.error
            ? payload.error
            : "Lookup failed.",
        );
      }

      onResolved(payload);
      setValue("");
      toast.success(
        payload.nameType === "Personal"
          ? `Added person from ORCID: ${payload.name}`
          : `Added organization from ROR: ${payload.name}`,
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Lookup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-w-[16rem] flex-1 items-center gap-2 sm:max-w-md">
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Paste ORCID or ROR ID"
        className="h-8"
        disabled={disabled || loading}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            void lookup();
          }
        }}
        aria-label={ariaLabel}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="shrink-0"
        disabled={disabled || loading || !value.trim()}
        onClick={() => void lookup()}
      >
        {loading ? <Loader2 className="animate-spin" /> : "Lookup"}
      </Button>
    </div>
  );
}
