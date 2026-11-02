"use client";

import { SelectWithLabel } from "@/components/common/select-with-label";

import { ALL_ROLES_OPTION, STATUS_OPTIONS } from "@/lib/constants";
import { SelectOption } from "@/lib/types";
import { useRoles } from "@/hooks/use-roles";
import { useQueryParams } from "@/hooks/use-search-params";

interface DropdownFilterProps {
  label: string;
  paramKey: string;
  options: SelectOption[];
}

export function DropdownFilter({
  label,
  paramKey,
  options,
}: DropdownFilterProps) {
  const { setParams, searchParams } = useQueryParams();
  const selectedValue = searchParams.get(paramKey);
  const selectedOption =
    options.find((option) => option.value === selectedValue) || options[0];

  return (
    <SelectWithLabel
      label={label}
      orientation="horizontal"
      containerClassName="w-auto"
      comboboxProps={{
        value: selectedOption,
        items: options,
        onValueChange: (option) => {
          if (option && option.value !== selectedOption?.value) {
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

interface StatusFilterProps {
  options?: SelectOption[];
}

export function StatusFilter({ options = STATUS_OPTIONS }: StatusFilterProps) {
  return <DropdownFilter label="Status" paramKey="status" options={options} />;
}

export function RolesFilter() {
  const { setParams, searchParams } = useQueryParams();
  const selectedRoleId = searchParams.get("roleId") ?? ALL_ROLES_OPTION.value;
  const { selectOptions, isLoading, isFetching, onScroll } = useRoles({
    includeAllOption: true,
  });

  const selectedOption =
    selectOptions.find((option) => option.value === selectedRoleId) ??
    (isLoading
      ? { value: selectedRoleId, label: "Loading..." }
      : ALL_ROLES_OPTION);

  return (
    <SelectWithLabel
      label="Role"
      orientation="horizontal"
      containerClassName="w-auto"
      isLoading={isLoading}
      isFetching={isFetching}
      loadingText="Loading roles..."
      emptyText="No Roles Found"
      comboboxListProps={{ onScroll, className: "max-h-40" }}
      comboboxProps={{
        value: selectedOption,
        items: selectOptions,
        onValueChange: (option) => {
          if (option && option.value !== selectedOption.value) {
            setParams({ roleId: String(option.value), page: "1" });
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
