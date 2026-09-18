import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { UIEvent, useCallback } from "react";

import { UseInfiniteScrollOptions } from "@/lib/types/common-hooks";

const NEXT_PAGE_SCROLL_THRESHOLD_PX = 50;

export function useInfiniteScroll<ItemType extends object>({
  queryKey,
  queryFn,
  fetchFunction,
  fetchFunctionQueryParams,
}: UseInfiniteScrollOptions<ItemType>) {
  const {
    data,
    isLoading,
    isFetching,
    hasNextPage,
    hasPreviousPage,
    fetchNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey,
    queryFn: queryFn
      ? queryFn
      : async ({ pageParam }) => {
          return (
            (await fetchFunction?.({
              ...fetchFunctionQueryParams,
              page: String(pageParam),
            })) ?? []
          );
        },
    initialPageParam: 1,
    getNextPageParam: (nextPage, _allPages, page) => {
      if (!nextPage || nextPage.length === 0) {
        return undefined;
      }

      return page + 1;
    },
    getPreviousPageParam: (lastPage, _allPages, page) => {
      if (!lastPage || lastPage.length === 0) {
        return undefined;
      }
      return page - 1;
    },
    placeholderData: keepPreviousData,
  });

  const onScroll = useCallback(
    (event: UIEvent<HTMLDivElement>) => {
      if (isLoading || !hasNextPage || isFetching) {
        return;
      }

      const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
      if (
        scrollHeight - scrollTop - clientHeight <=
        NEXT_PAGE_SCROLL_THRESHOLD_PX
      ) {
        fetchNextPage();
      }
    },
    [isLoading, hasNextPage, fetchNextPage, isFetching],
  );

  return {
    onScroll,
    data,
    hasPreviousPage,
    isLoading,
    hasNextPage,
    refetch,
    isFetching,
  };
}
