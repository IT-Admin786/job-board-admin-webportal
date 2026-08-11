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
  const labels = Object.fromEntries(
    options.map((option) => [String(option.value), option.label]),
  );
  const items = Object.keys(labels);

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
          items={items}
          modal
          value={value != null && value !== "" ? String(value) : null}
          onValueChange={(next) => setValue(next ?? "")}
          disabled={isLoading}
        >
          <ComboboxInput
            placeholder={inputPlaceholder}
            disabled={isLoading}
            showClear
            className="w-full min-w-0"
          />
          <ComboboxContent>
            <ComboboxEmpty>{emptyText}</ComboboxEmpty>
            <ComboboxList className="custom-scrollbar max-h-72">
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {labels[item]}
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
