"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Field, FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

import { MultiSelectProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const MultiSelect = ({
  label,
  labelProps,
  comboboxProps,
  orientation = "vertical",
  containerClassName,
  required = false,
  error,
}: MultiSelectProps) => {
  const {
    value = [],
    onChange: setValue,
    options,
    isLoading = false,
    placeholder = "Select options",
    loadingText = "Loading...",
    emptyText = "No options found",
  } = comboboxProps;

  const inputPlaceholder = isLoading ? loadingText : placeholder;
  const labels = Object.fromEntries(
    options.map((option) => [String(option.value), option.label]),
  );
  const items = Object.keys(labels);
  const selected = value.map(String);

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
          multiple
          modal
          value={selected}
          onValueChange={setValue}
          disabled={isLoading}
        >
          <ComboboxChips>
            <ComboboxValue>
              {selected.map((item) => (
                <ComboboxChip key={item}>{labels[item]}</ComboboxChip>
              ))}
            </ComboboxValue>
            <ComboboxChipsInput
              placeholder={inputPlaceholder}
              disabled={isLoading}
            />
          </ComboboxChips>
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
