"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { SelectOption, SelectWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Select } from "./select";

export function SelectWithLabel<SOpt extends SelectOption>({
  label,
  labelProps,
  comboboxProps,
  comboInputProps,
  orientation = "vertical",
  containerClassName,
  isFetching,
  required = false,
  emptyText,
  isLoading,
  placeholder,
  loadingText,
  addNewLabel,
  onAddNew,
  comboboxListProps,
  error,
}: SelectWithLabelProps<SOpt>) {
  return (
    <Field orientation={orientation} className={containerClassName}>
      <FieldLabel
        {...labelProps}
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </FieldLabel>
      <div>
        <Select
          {...comboboxProps}
          isLoading={isLoading}
          comboInputProps={comboInputProps}
          addNewLabel={addNewLabel}
          isFetching={isFetching}
          comboboxListProps={comboboxListProps}
          onAddNew={onAddNew}
          loadingText={loadingText}
          emptyText={emptyText}
          placeholder={placeholder}
          isInvalid={Boolean(error)}
        />

        {error ? <FieldError className="mt-1">{error}</FieldError> : null}
      </div>
    </Field>
  );
}
