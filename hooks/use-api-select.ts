import { QueryFunction, useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import type { ControllerRenderProps, FieldValues } from "react-hook-form";

import { SelectOption } from "@/lib/types";
import { useDebounce } from "./use-debounce";

type UseApiSelectOptions<
  ItemType extends FieldValues,
  ValueType,
  OptionType extends SelectOption,
> = {
  queryKey: readonly unknown[];
  fetchFunction: (
    query: BaseApiQueryParams,
  ) => Promise<ApiResponse<ItemType[]>>;
  queryFn?: QueryFunction<ItemType[]>;
  defaultItem?: ItemType | null;
  selectedItemValue: ValueType;
  objectToSelectOption: (obj: ItemType) => OptionType;
};

export function useApiSelect<
  ItemType extends FieldValues,
  ValueType,
  OptionType extends SelectOption = SelectOption,
>({
  queryKey,
  queryFn,
  fetchFunction,
  objectToSelectOption,
  selectedItemValue,
  defaultItem,
}: UseApiSelectOptions<ItemType, ValueType, OptionType>) {
  const [search, setSearch] = useState<string>("");
  const debouncedSearch = useDebounce({ value: search });

  const { data, refetch, isLoading } = useQuery<ItemType[]>({
    queryKey,
    queryFn: queryFn
      ? queryFn
      : async () => {
          const response = await fetchFunction({
            limit: "20",
            search: debouncedSearch,
          });
          return response?.data ?? [];
        },
  });
  const defaultItemOption = defaultItem
    ? objectToSelectOption(defaultItem)
    : undefined;

  const selectOptions: OptionType[] = useMemo(() => {
    let doesDefaultItemExist = false;

    const options =
      data?.map((item) => {
        const createdOption = objectToSelectOption(item);

        if (createdOption.value === defaultItemOption?.value) {
          doesDefaultItemExist = true;
        }
        return createdOption;
      }) ?? [];

    if (!doesDefaultItemExist && defaultItemOption) {
      options.push(defaultItemOption);
    }

    return options;
  }, [data, defaultItemOption, objectToSelectOption]);

  const selectedItem = useMemo(() => {
    if (selectedItemValue === defaultItemOption?.value) {
      return defaultItem;
    }

    return data?.find(
      (item) => objectToSelectOption(item).value === selectedItemValue,
    );
  }, [
    data,
    selectedItemValue,
    defaultItem,
    defaultItemOption?.value,
    objectToSelectOption,
  ]);

  const selectedOption = useMemo(() => {
    if (selectedItem) {
      return objectToSelectOption(selectedItem);
    }
    return null;
  }, [selectedItem, objectToSelectOption]);

  const onValueChange = (
    field: ControllerRenderProps<ItemType>,
    option: OptionType | null,
  ) => {
    field.onChange(option?.value);
  };

  useEffect(() => {
    refetch();
  }, [debouncedSearch, refetch]);
  return {
    isLoading,
    selectedItem,
    selectedOption,
    debouncedSearch,
    setSearch,
    selectOptions,
    data,
    onValueChange,
  };
}
