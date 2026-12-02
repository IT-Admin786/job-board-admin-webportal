export async function fetchAllPages<Item>(
  fetchPage: (
    query: BaseApiQueryParams,
  ) => Promise<ApiPaginationResponse<Item[]>>,
  limit: string,
): Promise<ApiPaginationResponse<Item[]>> {
  const items: Item[] = [];

  for (let page = 1; ; page++) {
    const response = await fetchPage({ page: String(page), limit });
    if (!response.success) return response;

    const pageItems = response.data ?? [];
    items.push(...pageItems);

    if (pageItems.length === 0 || items.length >= (response.total ?? 0)) {
      return { ...response, data: items, total: items.length };
    }
  }
}
