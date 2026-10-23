import { getApiMessage } from "@/lib/utils";

export interface ListSnapshot<T> {
  saved: T[];
  current: T[];
}

export interface SyncListResult<T> extends ListSnapshot<T> {
  errors: string[];
}

export interface SyncListOptions<T> extends ListSnapshot<T> {
  getId: (item: T) => string | undefined;
  isChanged: (saved: T, current: T) => boolean;
  upsertMany: (items: T[]) => Promise<ApiResponse<T[]>>;
  deleteMany: (ids: string[]) => Promise<ApiResponse<unknown>>;
}

// Syncs a list with one bulk delete and one bulk upsert. The upsert returns
// the full saved list, which becomes both the new saved and current state.
export async function syncList<T>({
  saved,
  current,
  getId,
  isChanged,
  upsertMany,
  deleteMany,
}: SyncListOptions<T>): Promise<SyncListResult<T>> {
  const savedById = new Map(saved.map((item) => [getId(item), item]));
  const currentIds = new Set(current.map(getId));

  const deletedIds = saved.flatMap((item) => {
    const id = getId(item);
    return id && !currentIds.has(id) ? [id] : [];
  });

  let nextSaved = saved;

  if (deletedIds.length > 0) {
    const response = await deleteMany(deletedIds);

    if (!response.success) {
      return { saved, current, errors: [getApiMessage(response)] };
    }

    nextSaved = saved.filter((item) => !deletedIds.includes(getId(item) ?? ""));
  }

  const changedItems = current.filter((item) => {
    const savedItem = savedById.get(getId(item));
    return !savedItem || isChanged(savedItem, item);
  });

  if (changedItems.length === 0) {
    return { saved: nextSaved, current, errors: [] };
  }

  const response = await upsertMany(changedItems);

  if (!response.success || !response.data) {
    return { saved: nextSaved, current, errors: [getApiMessage(response)] };
  }

  return { saved: response.data, current: response.data, errors: [] };
}
