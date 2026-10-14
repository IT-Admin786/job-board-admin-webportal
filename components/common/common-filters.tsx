"use client";

import { SelectWithLabel } from "@/components/common/select-with-label";

import { STATUS_OPTIONS } from "@/lib/constants";
import { SelectOption } from "@/lib/types";
import { useQueryParams } from "@/hooks/use-search-params";

interface StatusFilterProps {
  options?: SelectOption[];
  label?: string;
  paramKey?: string;
}

export function StatusFilter({
  options = STATUS_OPTIONS,
  label = "Status",
  paramKey = "status",
}: StatusFilterProps) {
  const { setParams, searchParams } = useQueryParams();
  const selectedStatusId = searchParams.get(paramKey);
  const selectedStatus =
    options.find((option) => option.value === selectedStatusId) || options[0];

  return (
    <SelectWithLabel
      label={label}
      orientation="horizontal"
      containerClassName="w-auto"
      comboboxProps={{
        value: selectedStatus,
        items: options,
        onValueChange: (option) => {
          if (option && option.value !== selectedStatus?.value) {
            setParams({ [paramKey]: String(option.value), page: "1" });
          }
        },
      }}
      comboInputProps={{
        showClear: false,
        className: "w-30",
      }}
    />
  );
}
