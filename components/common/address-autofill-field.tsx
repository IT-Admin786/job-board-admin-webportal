"use client";

import {
  FieldPath,
  FieldValues,
  PathValue,
  useFormContext,
} from "react-hook-form";

import { LocationSearchSelect } from "@/components/common/location-search-select";

import { DEFAULT_ADDRESS_AUTOFILL_FIELD_MAP } from "@/lib/constants";
import {
  AddressAutofillFieldMap,
  LocationAddressFields,
  LocationSelectOption,
} from "@/lib/types/location";
import { toLocationAddressFields } from "@/lib/utils";

interface AddressAutofillFieldProps {
  prefix?: string;
  fieldMap?: AddressAutofillFieldMap;
  label?: string;
  description?: string;
  placeholder?: string;
  disabled?: boolean;
  containerClassName?: string;
  onSelect?: (location: LocationSelectOption) => void;
}

/**
 * Address search that fills the surrounding react-hook-form fields with the
 * selected LocationIQ result. Must be rendered inside a FormProvider.
 *
 * - `prefix` points at a nested object, e.g. "addresses.0".
 * - `fieldMap` renames target fields; only the mapped fields are filled.
 */
export function AddressAutofillField<T extends FieldValues>({
  prefix,
  fieldMap = DEFAULT_ADDRESS_AUTOFILL_FIELD_MAP,
  description = "Pick a result to fill in the address fields below. You can still edit them.",
  containerClassName = "md:col-span-12 lg:col-span-12",
  onSelect,
  ...searchProps
}: AddressAutofillFieldProps) {
  const { setValue } = useFormContext<T>();

  const getFieldPath = (name: string) =>
    (prefix ? `${prefix}.${name}` : name) as FieldPath<T>;

  const handleSelect = (location: LocationSelectOption) => {
    const address = toLocationAddressFields(location);
    const mappedFields = Object.entries(fieldMap) as [
      keyof LocationAddressFields,
      string | undefined,
    ][];

    mappedFields.forEach(([addressKey, fieldName]) => {
      if (!fieldName) return;

      setValue(
        getFieldPath(fieldName),
        address[addressKey] as PathValue<T, FieldPath<T>>,
        { shouldValidate: true, shouldDirty: true },
      );
    });

    onSelect?.(location);
  };

  return (
    <LocationSearchSelect
      description={description}
      containerClassName={containerClassName}
      onSelect={handleSelect}
      {...searchProps}
    />
  );
}
