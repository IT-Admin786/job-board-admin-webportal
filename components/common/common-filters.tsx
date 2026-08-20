"use client";

import { SelectWithLabel } from "@/components/common/select-with-label";

import { STATUS_OPTIONS } from "@/lib/constants";
import { useQueryParams } from "@/hooks/use-search-params";

export function StatusFilter() {
  const { setParams, searchParams } = useQueryParams();
  const selectedStatusId = searchParams.get("status");
  const selectedStatus =
    STATUS_OPTIONS.find((option) => option.value === selectedStatusId) ||
    STATUS_OPTIONS[0];

  return (
    <SelectWithLabel
      label="Status"
      orientation="horizontal"
      containerClassName="w-auto"
      comboboxProps={{
        value: selectedStatus,
        items: STATUS_OPTIONS,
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
