"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { Field, FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

import { SelectOption, SelectWithLabelProps } from "@/lib/types";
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
    onChange,
    options,
    multiple = false,
    isLoading = false,
    placeholder = "Select option",
    loadingText = "Loading...",
    emptyText = "No options found",
  } = comboboxProps;

  const anchor = useComboboxAnchor();

  const selectedValues = Array.isArray(value)
    ? value.map(String)
    : value !== undefined && value !== ""
      ? [String(value)]
      : [];

  const selectedOptions = options.filter((option) =>
    selectedValues.includes(String(option.value)),
  );

  const selectedOption = multiple ? null : (selectedOptions[0] ?? null);

  const inputPlaceholder = isLoading ? loadingText : placeholder;

  const optionsList = (
    <>
      <ComboboxEmpty>{emptyText}</ComboboxEmpty>
      <ComboboxList className="custom-scrollbar max-h-72">
        {(option: SelectOption) => (
          <ComboboxItem key={option.value} value={option}>
            {option.label}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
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
        {multiple ? (
          <Combobox
            items={options}
            multiple
            modal={true}
            value={selectedOptions}
            onValueChange={(nextOptions) => {
              onChange(nextOptions.map((option) => String(option.value)));
            }}
            itemToStringLabel={(option) => option.label}
            isItemEqualToValue={(a, b) => String(a.value) === String(b.value)}
            disabled={isLoading}
          >
            <ComboboxChips ref={anchor}>
              <ComboboxValue>
                {selectedOptions.map((option) => (
                  <ComboboxChip key={option.value}>{option.label}</ComboboxChip>
                ))}
              </ComboboxValue>
              <ComboboxChipsInput
                placeholder={inputPlaceholder}
                disabled={isLoading}
              />
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>{optionsList}</ComboboxContent>
          </Combobox>
        ) : (
          <Combobox
            items={options}
            modal={true}
            value={selectedOption}
            onValueChange={(option) => {
              onChange(option ? String(option.value) : "");
            }}
            itemToStringLabel={(option) => option.label}
            isItemEqualToValue={(a, b) => String(a.value) === String(b.value)}
            disabled={isLoading}
          >
            <ComboboxInput
              placeholder={inputPlaceholder}
              disabled={isLoading}
            />
            <ComboboxContent>{optionsList}</ComboboxContent>
          </Combobox>
        )}
        {error ? <FieldError>{error}</FieldError> : null}
      </div>
    </Field>
  );
};
