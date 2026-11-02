import { useEffect, useMemo, useState } from "react";

import { SelectOption, SelectOptionValue } from "@/lib/types";
import { UseInfiniteScrollOptions } from "@/lib/types/common-hooks";
import { useDebounce } from "./use-debounce";
import { useInfiniteScroll } from "./use-infinite-scroll";

type UseApiSelectOptions<
  ItemType extends object,
  OptionType extends SelectOption,
> = Omit<UseInfiniteScrollOptions<ItemType>, "fetchFunction"> & {
  defaultItem?: ItemType | null;
  defaultOption?: OptionType | null;
  fetchFunction?: (
    query: BaseApiQueryParams,
  ) => Promise<ApiResponse<ItemType[]>>;
  objectToSelectOption: (obj: ItemType) => OptionType;
};

export function useApiSelect<
  ItemType extends object,
  OptionType extends SelectOption = SelectOption,
>({
  queryKey,
  queryFn,
  fetchFunction,
  objectToSelectOption,
  defaultItem,
  defaultOption,
}: UseApiSelectOptions<ItemType, OptionType>) {
  const [search, setSearch] = useState<string>("");
  const [selectedItem, setSelectedItem] = useState<ItemType | null | undefined>(
    defaultItem,
  );
  const [isDefaultOptionReplaced, setIsDefaultOptionReplaced] = useState(false);
  const debouncedSearch = useDebounce({ value: search });

  const {
    data: pageData,
    refetch,
    isLoading,
    onScroll,
    hasPreviousPage,
    hasNextPage,
    isFetching,
  } = useInfiniteScroll<ItemType>({
    queryKey,
    queryFn: queryFn
      ? queryFn
      : async ({ pageParam }) => {
          const response = await fetchFunction?.({
            page: String(pageParam),
            limit: "20",
            search: debouncedSearch,
          });

          return response?.data ?? [];
        },
  });
  const data = pageData?.pages?.flatMap((page) => page);

  const defaultItemOption = defaultItem
    ? objectToSelectOption(defaultItem)
    : (defaultOption ?? undefined);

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

  const selectedOption = useMemo(() => {
    if (selectedItem) {
      return objectToSelectOption(selectedItem);
    }
    if (!isDefaultOptionReplaced && defaultOption) {
      return defaultOption;
    }
    return null;
  }, [
    selectedItem,
    objectToSelectOption,
    isDefaultOptionReplaced,
    defaultOption,
  ]);

  const handleSelectItem = (value: string | number | undefined) => {
    const newSelectedItem = data?.find(
      (item) => objectToSelectOption(item).value === value,
    );
    setSelectedItem(newSelectedItem ?? null);
    setIsDefaultOptionReplaced(true);
  };

  const onValueChange = (
    onChange: (value?: SelectOptionValue) => void,
    option: OptionType | null,
  ) => {
    onChange(option?.value);
    handleSelectItem(option?.value);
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
    handleSelectItem,
    setSelectedItem,
    data,
    onValueChange,
    hasNextPage,
    hasPreviousPage,
    onScroll,
    isFetching,
    refetch,
  };
}
