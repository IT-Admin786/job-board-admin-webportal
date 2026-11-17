"use client";

import {
  Combobox,
  ComboboxAddNew,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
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
  isLoading = false,
  placeholder = "Select options",
  loadingText = "Loading...",
  emptyText = "No options found",
  error,
  onAddNew,
  addNewLabel,
}: MultiSelectProps) => {
  const { value, onValueChange, items } = comboboxProps;

  const anchor = useComboboxAnchor();
  const inputPlaceholder = isLoading ? loadingText : placeholder;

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
          value={value}
          onValueChange={onValueChange}
          itemToStringValue={(option) => option.label}
          isItemEqualToValue={(a, b) => String(a.value) === String(b.value)}
          disabled={isLoading}
        >
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {value?.map((option) => (
                <ComboboxChip key={option.value}>{option.label}</ComboboxChip>
              ))}
            </ComboboxValue>
            <ComboboxChipsInput
              placeholder={value?.length ? undefined : inputPlaceholder}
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
            {onAddNew && (
              <>
                <ComboboxSeparator />
                <div className="px-1 pb-1">
                  <ComboboxAddNew
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={onAddNew}
                  >
                    {addNewLabel ?? "Add New"}
                  </ComboboxAddNew>
                </div>
              </>
            )}
          </ComboboxContent>
        </Combobox>
        {error ? <FieldError>{error}</FieldError> : null}
      </div>
    </Field>
  );
};
