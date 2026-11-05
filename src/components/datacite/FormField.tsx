import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { DocLink } from "./DocLink";

type DocLinkConfig = {
  href: string;
  label: string;
};

type FormFieldProps = {
  id?: string;
  label: string;
  required?: boolean;
  description?: React.ReactNode;
  docLink?: DocLinkConfig;
  error?: string;
  className?: string;
  children: React.ReactNode;
};

export function FormField({
  id,
  label,
  required,
  description,
  docLink,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id} className="text-datacite-blue-dark">
        {label}
        {required ? (
          <span className="text-destructive" aria-hidden>
            *
          </span>
        ) : null}
      </Label>
      {children}
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {description || docLink ? (
        <p className="text-sm text-muted-foreground">
          {description}
          {description && docLink ? " " : null}
          {docLink ? (
            <DocLink href={docLink.href}>{docLink.label}</DocLink>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
