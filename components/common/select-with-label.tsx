"use client";

import {
  Combobox,
  ComboboxAddNew,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { SelectWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const SelectWithLabel = ({
  label,
  labelProps,
  comboboxProps,
  comboInputProps,
  orientation = "vertical",
  containerClassName,
  required = false,
  isLoading,
  placeholder,
  loadingText,
  emptyText,
  onAddNew,
  addNewLabel,
  error,
}: SelectWithLabelProps) => {
  const inputPlaceholder = isLoading ? loadingText : placeholder;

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
        <Combobox
          modal
          itemToStringValue={(option) => option.label}
          disabled={isLoading}
          {...comboboxProps}
        >
          <ComboboxInput
            showClear
            {...comboInputProps}
            placeholder={inputPlaceholder}
            disabled={isLoading}
          />
          <ComboboxContent>
            <ComboboxEmpty>{emptyText || "No Items Found"}</ComboboxEmpty>
            <ComboboxList className="custom-scrollbar max-h-72">
              {(option) => (
                <ComboboxItem key={option.value} value={option}>
                  {option.label}
                </ComboboxItem>
              )}
            </ComboboxList>
            {onAddNew && (
              <>
                <ComboboxSeparator />
                <ComboboxAddNew onClick={onAddNew}>
                  {addNewLabel ?? "Add New"}
                </ComboboxAddNew>
              </>
            )}
          </ComboboxContent>
        </Combobox>
        {error ? <FieldError>{error}</FieldError> : null}
      </div>
    </Field>
  );
};
