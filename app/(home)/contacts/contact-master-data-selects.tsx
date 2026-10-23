import { SelectWithLabel } from "@/components/common";

import { SelectOption } from "@/lib/types";
import { useApiSelect } from "@/hooks/use-api-select";
import { useCertificationAreas } from "@/hooks/use-certification-areas";
import { useLanguages } from "@/hooks/use-languages";
import { useSchoolTypes } from "@/hooks/use-school-types";
import { useSchools } from "@/hooks/use-schools";

type ApiSelectState = Pick<
  ReturnType<typeof useApiSelect>,
  | "isLoading"
  | "isFetching"
  | "onScroll"
  | "selectOptions"
  | "setSearch"
  | "handleSelectItem"
  | "selectedOption"
>;

interface MasterDataSelectProps {
  label: string;
  defaultOption?: SelectOption;
  onChange: (option: SelectOption | null) => void;
  error?: string;
  required?: boolean;
  containerClassName?: string;
}

interface ApiSelectFieldProps extends Omit<
  MasterDataSelectProps,
  "defaultOption"
> {
  select: ApiSelectState;
  placeholder: string;
  emptyText: string;
  loadingText: string;
}

function ApiSelectField({
  select,
  label,
  placeholder,
  emptyText,
  loadingText,
  onChange,
  error,
  required,
  containerClassName,
}: ApiSelectFieldProps) {
  return (
    <SelectWithLabel
      containerClassName={containerClassName}
      label={label}
      placeholder={placeholder}
      emptyText={emptyText}
      isLoading={select.isLoading}
      isFetching={select.isFetching}
      comboboxListProps={{
        onScroll: select.onScroll,
        className: "max-h-40",
      }}
      comboboxProps={{
        items: select.selectOptions,
        filteredItems: select.selectOptions,
        onInputValueChange: select.setSearch,
        onValueChange: (option) => {
          onChange(option);
          select.handleSelectItem(option?.value);
        },
        value: select.selectedOption,
      }}
      comboInputProps={{ showClear: !required }}
      loadingText={loadingText}
      error={error}
      required={required}
    />
  );
}

export function LanguageSelect({
  defaultOption,
  ...props
}: MasterDataSelectProps) {
  const select = useLanguages({ defaultOption });

  return (
    <ApiSelectField
      select={select}
      placeholder="e.g. English"
      emptyText="No Languages Found"
      loadingText="Loading languages..."
      {...props}
    />
  );
}

export function SchoolTypeSelect({
  defaultOption,
  ...props
}: MasterDataSelectProps) {
  const select = useSchoolTypes({ defaultOption });

  return (
    <ApiSelectField
      select={select}
      placeholder="e.g. Public School"
      emptyText="No School Types Found"
      loadingText="Loading school types..."
      {...props}
    />
  );
}

export function CertificationAreaSelect({
  defaultOption,
  ...props
}: MasterDataSelectProps) {
  const select = useCertificationAreas({ defaultOption });

  return (
    <ApiSelectField
      select={select}
      placeholder="e.g. Special Education"
      emptyText="No Certification Areas Found"
      loadingText="Loading certification areas..."
      {...props}
    />
  );
}

export function SchoolSelect({
  defaultOption,
  ...props
}: MasterDataSelectProps) {
  const select = useSchools({ defaultOption });

  return (
    <ApiSelectField
      select={select}
      placeholder="e.g. Campbell Pre-School"
      emptyText="No Schools Found"
      loadingText="Loading schools..."
      {...props}
    />
  );
}

export const toDefaultOption = (
  value?: string | null,
  label?: string | null,
): SelectOption | undefined => (value && label ? { value, label } : undefined);
