"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

import { SelectWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const SelectWithLabel = ({
  label,
  labelProps,
  comboboxProps,
  orientation = "vertical",
  containerClassName,
  required = false,
  error,
}: SelectWithLabelProps) => {
  const {
    value,
    onChange: setValue,
    options,
    isLoading = false,
    placeholder = "Select option",
    loadingText = "Loading...",
    emptyText = "No options found",
  } = comboboxProps;

  const inputPlaceholder = isLoading ? loadingText : placeholder;
  const selectedValue = options.find((option) => option.value == value) ?? null;

  return (
    <Field orientation={orientation} className={containerClassName}>
      <Label
        {...labelProps}
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </Label>
      <div>
        <Combobox
          items={options}
          modal
          value={selectedValue}
          onValueChange={(option) => setValue(String(option?.value ?? ""))}
          itemToStringValue={(option) => option.label}
          disabled={isLoading}
        >
          <ComboboxInput
            placeholder={inputPlaceholder}
            disabled={isLoading}
            showClear
          />
          <ComboboxContent>
            <ComboboxEmpty>{emptyText}</ComboboxEmpty>
            <ComboboxList className="custom-scrollbar max-h-72">
              {(option) => (
                <ComboboxItem key={option.value} value={option}>
                  {option.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        {error ? <FieldError>{error}</FieldError> : null}
      </div>
    </Field>
  );
};
