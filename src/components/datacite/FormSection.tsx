"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { H3 } from "@/components/datacite/Headings";
import { cn } from "@/lib/utils";

type FormSectionProps = {
  title: string;
  description?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  /** When false, the section starts collapsed. Defaults to true. */
  defaultOpen?: boolean;
};

export function FormSection({
  title,
  description,
  className,
  children,
  defaultOpen = true,
}: FormSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <section className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col gap-1 border-b border-border pb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-3 text-left"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => setOpen((value) => !value)}
        >
          <H3 className="mt-0 text-datacite-blue-dark font-semibold">
            {title}
          </H3>
          <ChevronDown
            className={cn(
              "size-5 shrink-0 text-datacite-blue-dark transition-transform",
              !open && "-rotate-90",
            )}
            aria-hidden
          />
        </button>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {open ? (
        <div id={contentId} className="flex flex-col gap-6">
          {children}
        </div>
      ) : (
        <div id={contentId} hidden />
      )}
    </section>
  );
}
