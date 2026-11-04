import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

type DocLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  showIcon?: boolean;
};

export function DocLink({
  href,
  children,
  className,
  showIcon = false,
}: DocLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1 text-datacite-blue-muted underline-offset-2 hover:underline",
        className,
      )}
    >
      {children}
      {showIcon ? <ExternalLink className="size-3" aria-hidden /> : null}
    </a>
  );
}
