"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { SelectWithLabel } from "@/components/common";

import {
  getJobCategoriesClient,
  getJobCategoryById,
} from "@/lib/api/master-management/job-categories";
import { ApiJobCategory } from "@/lib/schemas/master-management/job-category";
import { SelectOption } from "@/lib/types";
import { StatusEnum } from "@/lib/types/common";
import { useApiSelect } from "@/hooks/use-api-select";

interface BlogJobCategoryFieldProps {
  value?: string | null;
  defaultOption?: SelectOption | null;
  onChange: (jobCategoryId: string | null) => void;
  disabled?: boolean;
  error?: string;
  containerClassName?: string;
}

function toJobCategoryOption(jobCategory: ApiJobCategory): SelectOption {
  return { label: jobCategory.name, value: jobCategory.jobCategoryId };
}

export function BlogJobCategoryField({
  value,
  defaultOption,
  onChange,
  disabled = false,
  error,
  containerClassName,
}: BlogJobCategoryFieldProps) {
  const [pickedOption, setPickedOption] = useState<SelectOption | null>(null);

  const { selectOptions, isLoading, isFetching, setSearch, onScroll } =
    useApiSelect<ApiJobCategory>({
      queryKey: ["blog-job-categories-dropdown"],
      fetchFunction: (query) =>
        getJobCategoriesClient({ ...query, status: StatusEnum.ACTIVE }),
      objectToSelectOption: toJobCategoryOption,
    });

  const knownOption = [pickedOption, defaultOption, ...selectOptions].find(
    (option) => option && option.value === value,
  );

  const { data: fetchedOption } = useQuery({
    queryKey: ["blog-job-category", value],
    queryFn: async () => {
      const response = await getJobCategoryById(String(value));
      return response.data ? toJobCategoryOption(response.data) : null;
    },
    enabled: Boolean(value) && !knownOption,
  });

  const selectedOption = value ? (knownOption ?? fetchedOption ?? null) : null;
  const items =
    selectedOption &&
    !selectOptions.some((option) => option.value === selectedOption.value)
      ? [...selectOptions, selectedOption]
      : selectOptions;

  const onSelect = (option: SelectOption | null) => {
    setPickedOption(option);
    onChange(option ? String(option.value) : null);
  };

  return (
    <div className={containerClassName}>
      <SelectWithLabel
        label="Job Category"
        placeholder="Select a job category"
        emptyText="No Job Categories Found"
        loadingText="Loading Job Categories..."
        isLoading={isLoading}
        isFetching={isFetching}
        comboboxProps={{
          items,
          filteredItems: items,
          onInputValueChange: setSearch,
          value: selectedOption,
          onValueChange: onSelect,
          disabled: isLoading || disabled,
        }}
        comboboxListProps={{ onScroll, className: "max-h-40" }}
        comboInputProps={{ showClear: false }}

        error={error}
      />
    </div>
  );
}
