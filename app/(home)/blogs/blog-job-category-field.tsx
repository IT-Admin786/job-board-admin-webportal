"use client";

import { SelectWithLabel } from "@/components/common";

import { getJobCategoriesClient } from "@/lib/api/master-management/job-categories";
import { BlogJobCategory } from "@/lib/schemas/blogs";
import { SelectOptionValue } from "@/lib/types";
import { StatusEnum } from "@/lib/types/common";
import { useApiSelect } from "@/hooks/use-api-select";

interface BlogJobCategoryFieldProps {
  defaultJobCategory?: BlogJobCategory | null;
  onChange: (jobCategoryId?: SelectOptionValue) => void;
  disabled?: boolean;
  error?: string;
  containerClassName?: string;
}

export function BlogJobCategoryField({
  defaultJobCategory,
  onChange,
  disabled = false,
  error,
  containerClassName,
}: BlogJobCategoryFieldProps) {
  const {
    selectOptions,
    selectedOption,
    isLoading,
    isFetching,
    setSearch,
    onScroll,
    onValueChange,
  } = useApiSelect<BlogJobCategory>({
    queryKey: ["blog-job-categories-dropdown"],
    fetchFunction: (query) =>
      getJobCategoriesClient({ ...query, status: StatusEnum.ACTIVE }),
    objectToSelectOption: ({ name, jobCategoryId }) => ({
      label: name,
      value: jobCategoryId,
    }),
    defaultItem: defaultJobCategory,
  });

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
          items: selectOptions,
          filteredItems: selectOptions,
          onInputValueChange: setSearch,
          value: selectedOption,
          onValueChange: (option) => onValueChange(onChange, option),
          disabled: isLoading || disabled,
        }}
        comboboxListProps={{ onScroll, className: "max-h-40" }}
        comboInputProps={{ showClear: false }}
        error={error}
        required
      />
    </div>
  );
}
