import { Plus, Trash2, X } from "lucide-react";
import { ReactNode, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";

import { cn } from "@/lib/utils";

interface ContactFormSectionProps {
  legend: string;
  addLabel: string;
  emptyText: string;
  isEmpty: boolean;
  error?: string;
  disabled?: boolean;
  onAdd: () => void;
  children: ReactNode;
}

export function ContactFormSection({
  legend,
  addLabel,
  emptyText,
  isEmpty,
  error,
  disabled,
  onAdd,
  children,
}: ContactFormSectionProps) {
  return (
    <FieldSet>
      <FieldLegend className="flex w-full items-center justify-between">
        {legend}
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={onAdd}
        >
          <Plus />
          {addLabel}
        </Button>
      </FieldLegend>

      {isEmpty ? (
        <p className="col-span-full text-sm text-muted-foreground">
          {emptyText}
        </p>
      ) : (
        children
      )}

      {error && <FieldError className="col-span-full">{error}</FieldError>}
    </FieldSet>
  );
}

interface ContactFormEntryProps {
  title: string;
  removeLabel: string;
  disabled?: boolean;
  onRemove: () => void;
  children: ReactNode;
}

export function ContactFormEntry({
  title,
  removeLabel,
  disabled,
  onRemove,
  children,
}: ContactFormEntryProps) {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardAction>
          <RemoveRowButton
            label={removeLabel}
            disabled={disabled}
            onClick={onRemove}
          />
        </CardAction>
      </CardHeader>
      <CardContent>
        <FieldSet>{children}</FieldSet>
      </CardContent>
    </Card>
  );
}

interface OptionalFieldGroupProps {
  title: string;
  addLabel: string;
  defaultOpen?: boolean;
  disabled?: boolean;
  onRemove: () => void;
  children: ReactNode;
}

export function OptionalFieldGroup({
  title,
  addLabel,
  defaultOpen = false,
  disabled,
  onRemove,
  children,
}: OptionalFieldGroupProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (!isOpen) {
    return (
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="col-span-12 justify-self-start md:col-span-6"
        disabled={disabled}
        onClick={() => setIsOpen(true)}
      >
        <Plus />
        {addLabel}
      </Button>
    );
  }

  return (
    <>
      <Separator className="col-span-full" />

      <FieldSet className="col-span-full">
        <FieldLegend
          variant="label"
          className="mb-0 flex w-full items-center justify-between"
        >
          {title}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive"
            disabled={disabled}
            onClick={() => {
              onRemove();
              setIsOpen(false);
            }}
          >
            <X />
            Remove
          </Button>
        </FieldLegend>
        {children}
      </FieldSet>

      <Separator className="col-span-full" />
    </>
  );
}

interface RemoveRowButtonProps {
  label: string;
  disabled?: boolean;
  className?: string;
  onClick: () => void;
}

export function RemoveRowButton({
  label,
  disabled,
  className,
  onClick,
}: RemoveRowButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(
        "border border-destructive text-destructive hover:text-destructive",
        className,
      )}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <Trash2 />
    </Button>
  );
}
