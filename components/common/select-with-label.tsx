"use client";

import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxAddNew,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { InputGroup } from "@/components/ui/input-group";

import { SelectOption, SelectWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SelectWithLabel<SOpt extends SelectOption>({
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
}: SelectWithLabelProps<SOpt>) {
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
          disabled={isLoading}
          isItemEqualToValue={(item, value) => item.value === value.value}
          {...comboboxProps}
        >
          {comboboxProps?.onInputValueChange ? (
            <InputGroup>
              <ComboboxTrigger
                render={
                  <Button
                    variant="ghost"
                    loading={isLoading}
                    className="h-8 justify-between w-full font-normal pr-2"
                  >
                    <div className="text-start group-has-data-[slot=combobox-clear]/input-group:w-90/100 truncate">
                      <ComboboxValue placeholder={inputPlaceholder} />
                    </div>
                    {!isLoading && (
                      <ChevronDownIcon
                        className="pointer-events-none group-has-data-[slot=combobox-clear]/input-group:hidden 
                          text-muted-foreground group-hover/input-group:text-foreground
                          "
                      />
                    )}
                  </Button>
                }
              />
              {(comboInputProps?.showClear === undefined ||
                comboInputProps?.showClear === true) &&
                !isLoading && (
                  <ComboboxClear
                    disabled={isLoading}
                    className="absolute inset-y-0 right-1 my-auto text-muted-foregound hover:text-foreground"
                  />
                )}
            </InputGroup>
          ) : (
            <ComboboxInput
              showClear
              {...comboInputProps}
              placeholder={inputPlaceholder}
              disabled={isLoading}
              aria-invalid={Boolean(error)}
            />
          )}

          <ComboboxContent>
            {comboboxProps?.onInputValueChange && (
              <ComboboxInput
                {...comboInputProps}
                showClear={false}
                showTrigger={false}
                placeholder={inputPlaceholder}
                disabled={isLoading}
              />
            )}
            <ComboboxEmpty>{emptyText || "No Items Found"}</ComboboxEmpty>
            <ComboboxList className="custom-scrollbar max-h-72 mt-1">
              {(option: SOpt) => (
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
        {error ? <FieldError className="mt-1">{error}</FieldError> : null}
      </div>
    </Field>
  );
}
