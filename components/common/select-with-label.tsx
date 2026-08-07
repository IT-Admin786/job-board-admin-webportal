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
  value,
  onChange,
  options,
  isRequired = false,
  isLoading = false,
  placeholder = "Select option",
  loadingText = "Loading...",
  emptyText = "No options found",
  error,
  className,
}: SelectWithLabelProps) => {
  const selectedOption =
    value !== undefined && value !== ""
      ? (options.find((option) => String(option.id) === String(value)) ?? null)
      : null;

  return (
    <Field
      className={cn(
        "grid grid-cols-6 gap-2 items-center justify-center",
        className,
      )}
    >
      <FieldLabel
        required={isRequired}
        className="col-span-2 whitespace-nowrap text-md font-semibold"
      >
        {label}
      </FieldLabel>

      <div className="flex flex-col w-full gap-1 col-span-4">
        <Combobox
          items={options}
          value={selectedOption}
          onValueChange={(option) => {
            onChange(option ? String(option.id) : "");
          }}
          itemToStringLabel={(option) => option.label}
          isItemEqualToValue={(a, b) => String(a.id) === String(b.id)}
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
                <ComboboxItem key={option.id} value={option}>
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
