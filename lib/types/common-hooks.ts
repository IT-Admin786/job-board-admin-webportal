import { QueryFunction } from "@tanstack/react-query";

export type UseInfiniteScrollOptions<ItemType extends object> = {
  queryKey: readonly unknown[];
  fetchFunctionQueryParams?: BaseApiQueryParams;
  fetchFunction?: (query?: BaseApiQueryParams) => Promise<ItemType[]>;
  queryFn?: QueryFunction<ItemType[], readonly unknown[], number> | undefined;
};
