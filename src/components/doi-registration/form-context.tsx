"use client";

import { createContext, useContext } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { DoiFormValues } from "./schema";

const DoiFormContext = createContext<UseFormReturn<DoiFormValues> | null>(null);

export function DoiFormProvider({
  form,
  children,
}: {
  form: UseFormReturn<DoiFormValues>;
  children: React.ReactNode;
}) {
  return (
    <DoiFormContext.Provider value={form}>{children}</DoiFormContext.Provider>
  );
}

export function useDoiForm() {
  const form = useContext(DoiFormContext);
  if (!form) {
    throw new Error("useDoiForm must be used within DoiFormProvider");
  }
  return form;
}

export function fieldError(
  errors: UseFormReturn<DoiFormValues>["formState"]["errors"],
  path: string,
): string | undefined {
  const parts = path.split(".");
  let current: unknown = errors;
  for (const part of parts) {
    if (!current || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  if (
    current &&
    typeof current === "object" &&
    "message" in current &&
    typeof (current as { message: unknown }).message === "string"
  ) {
    return (current as { message: string }).message;
  }
  return undefined;
}
