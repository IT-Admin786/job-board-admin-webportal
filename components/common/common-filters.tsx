"use client";

import { SelectWithLabel } from "@/components/common/select-with-label";

import { STATUS_OPTIONS } from "@/lib/constants";
import { SelectOption } from "@/lib/types";
import { useQueryParams } from "@/hooks/use-search-params";

interface StatusFilterProps {
  options?: SelectOption[];
}

export function StatusFilter({ options = STATUS_OPTIONS }: StatusFilterProps) {
  const { setParams, searchParams } = useQueryParams();
  const selectedStatusId = searchParams.get("status");
  const selectedStatus =
    options.find((option) => option.value === selectedStatusId) || options[0];

  return (
    <SelectWithLabel
      label="Status"
      orientation="horizontal"
      containerClassName="w-auto"
      comboboxProps={{
        value: selectedStatus,
        items: options,
        onValueChange: (option) => {
          if (option && option.value !== selectedStatus?.value) {
            setParams({ status: String(option.value), page: "1" });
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
