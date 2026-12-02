export async function fetchAllPages<Item>(
  fetchPage: (
    query: BaseApiQueryParams,
  ) => Promise<ApiPaginationResponse<Item[]>>,
  limit: string,
): Promise<ApiPaginationResponse<Item[]>> {
  const items: Item[] = [];
  const pageSize = Number(limit);

  for (let page = 1; ; page++) {
    const response = await fetchPage({ page: String(page), limit });
    if (!response.success) return response;

    const pageItems = response.data ?? [];
    items.push(...pageItems);

    const isLastPage =
      typeof response.total === "number"
        ? items.length >= response.total
        : pageItems.length < pageSize;

    if (pageItems.length === 0 || isLastPage) {
      return { ...response, data: items, total: items.length };
    }
  }
}
