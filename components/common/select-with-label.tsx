import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { SelectOption, SelectWithLabelProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const SelectWithLabel = ({
  label,
  comboboxProps,
  containerClassName,
  required = false,
  error,
}: SelectWithLabelProps) => {
  const {
    value,
    onChange,
    options,
    isLoading = false,
    placeholder = "Select option",
    loadingText = "Loading...",
    emptyText = "No options found",
  } = comboboxProps;

  const selectedOption =
    value !== undefined && value !== ""
      ? (options.find((option) => String(option.value) === String(value)) ??
        null)
      : null;

  return (
    <Field
      className={cn(
        "grid grid-cols-6 gap-2 items-center justify-center",
        containerClassName,
      )}
    >
      <FieldLabel
        required={required}
        className="col-span-2 whitespace-nowrap text-md font-semibold"
      >
        {label}
      </FieldLabel>

      <div className="flex flex-col w-full gap-1 col-span-4">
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
            placeholder={isLoading ? loadingText : placeholder}
            disabled={isLoading}
            className="w-full"
          />
          <ComboboxContent>
            <ComboboxEmpty>{emptyText}</ComboboxEmpty>
            <ComboboxList className="custom-scrollbar max-h-72">
              {(option: SelectOption) => (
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
