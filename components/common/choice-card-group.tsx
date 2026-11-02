"use client";

import { useId } from "react";

import {
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import { cn } from "@/lib/utils";

interface ChoiceCardOption<T extends string> {
  value: T;
  label: string;
  description?: string;
}

interface ChoiceCardGroupProps<T extends string> {
  options: ChoiceCardOption<T>[];
  value?: T | null;
  onValueChange: (value: T) => void;
  label?: string;
  ariaLabel?: string;
  description?: string;
  required?: boolean;
  error?: string;
  className?: string;
}

export function ChoiceCardGroup<T extends string>({
  options,
  value,
  onValueChange,
  label,
  ariaLabel,
  description,
  required,
  error,
  className,
}: ChoiceCardGroupProps<T>) {
  const groupId = useId();
  const labelId = `${groupId}-label`;

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <FieldLabel id={labelId} required={required} className="text-base">
          {label}
        </FieldLabel>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}

      <RadioGroup
        value={value ?? ""}
        onValueChange={(selected) => onValueChange(selected as T)}
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : ariaLabel}
        aria-invalid={Boolean(error)}
        className={cn("grid gap-3 sm:grid-cols-2", className)}
      >
        {options.map((option) => {
          const optionId = `${groupId}-${option.value}`;
          return (
            <Label
              key={option.value}
              htmlFor={optionId}
              className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/50 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5"
            >
              <RadioGroupItem
                id={optionId}
                value={option.value}
                className="mt-0.5"
              />
              <span className="flex flex-col gap-1">
                <span className="text-base font-medium">{option.label}</span>
                {option.description && (
                  <span className="text-sm leading-relaxed font-normal text-muted-foreground">
                    {option.description}
                  </span>
                )}
              </span>
            </Label>
          );
        })}
      </RadioGroup>

      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}
