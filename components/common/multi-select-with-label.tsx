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
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { Field, FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

import { MultiSelectProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const MultiSelectWithLabel = ({
  label,
  labelProps,
  comboboxProps,
  orientation = "vertical",
  containerClassName,
  required = false,
  error,
}: MultiSelectProps) => {
  const {
    value,
    onChange: setValue,
    options,
    isLoading = false,
    placeholder = "Select options",
    loadingText = "Loading...",
    emptyText = "No options found",
  } = comboboxProps;

  const anchor = useComboboxAnchor();
  const inputPlaceholder = isLoading ? loadingText : placeholder;
  const selectedValue = options.filter((option) =>
    value?.some((item) => item == option.value),
  );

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
          multiple
          modal
          value={selectedValue}
          onValueChange={(next) =>
            setValue(next.map((option) => String(option.value)))
          }
          itemToStringValue={(option) => option.label}
          isItemEqualToValue={(a, b) => String(a.value) === String(b.value)}
          disabled={isLoading}
        >
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {selectedValue.map((option) => (
                <ComboboxChip key={option.value}>{option.label}</ComboboxChip>
              ))}
            </ComboboxValue>
            <ComboboxChipsInput
              placeholder={selectedValue.length ? undefined : inputPlaceholder}
              disabled={isLoading}
            />
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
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
