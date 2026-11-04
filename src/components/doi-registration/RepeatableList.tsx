"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type RepeatableAddAction = {
  label: string;
  onClick: () => void;
};

type RepeatableListProps = {
  title: string;
  description?: React.ReactNode;
  count: number;
  max?: number;
  /** Single add action (legacy). Ignored when `addActions` is provided. */
  emptyLabel?: string;
  addLabel?: string;
  onAdd?: () => void;
  /** Multiple add actions (e.g. Add person / Add organization). */
  addActions?: RepeatableAddAction[];
  /** Extra controls rendered to the right of the add buttons. */
  addActionsExtra?: React.ReactNode;
  showItems: boolean;
  onToggleShow: () => void;
  className?: string;
  children: React.ReactNode;
};

export function RepeatableList({
  title,
  description,
  count,
  max,
  emptyLabel,
  addLabel,
  onAdd,
  addActions,
  addActionsExtra,
  showItems,
  onToggleShow,
  className,
  children,
}: RepeatableListProps) {
  const atCap = typeof max === "number" && count >= max;
  const hasItems = count > 0;

  const actions: RepeatableAddAction[] =
    addActions && addActions.length > 0
      ? addActions
      : onAdd
        ? [
            {
              label: hasItems ? (addLabel ?? "Add") : (emptyLabel ?? "Add"),
              onClick: onAdd,
            },
          ]
        : [];

  const renderAddButtons = (forEmptyState: boolean) => (
    <div className="flex flex-wrap items-center gap-2">
      {actions.map((action) => (
        <Button
          key={action.label}
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={action.onClick}
          disabled={!forEmptyState && atCap}
        >
          <Plus />
          {action.label}
        </Button>
      ))}
      {addActionsExtra}
    </div>
  );

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-semibold text-datacite-blue-dark">
            {title}
            {hasItems ? (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({count})
              </span>
            ) : null}
          </h4>
          {hasItems ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onToggleShow}
            >
              {showItems ? `Hide ${title}` : `Show ${title}`}
            </Button>
          ) : null}
        </div>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>

      {!hasItems ? renderAddButtons(true) : null}

      {hasItems && showItems ? (
        <div className="flex flex-col gap-4">{children}</div>
      ) : null}

      {hasItems ? renderAddButtons(false) : null}
    </div>
  );
}

type RepeatableItemProps = {
  onRemove?: () => void;
  children: React.ReactNode;
  className?: string;
};

export function RepeatableItem({
  onRemove,
  children,
  className,
}: RepeatableItemProps) {
  return (
    <div
      className={cn(
        "relative rounded-lg border border-border bg-background p-4 shadow-xs",
        className,
      )}
    >
      {onRemove ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"
          onClick={onRemove}
          aria-label="Remove"
        >
          <Trash2 />
        </Button>
      ) : null}
      <div className={cn("flex flex-col gap-3", onRemove && "pr-10")}>
        {children}
      </div>
    </div>
  );
}
