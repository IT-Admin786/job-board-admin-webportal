import { getApiMessage, isShallowEqual } from "@/lib/utils";

export interface ListSnapshot<T> {
  saved: T[];
  current: T[];
}

export interface SyncListResult<T> extends ListSnapshot<T> {
  errors: string[];
}

export interface GroupSnapshot<T> {
  saved: T;
  current: T;
}

export interface SyncGroupResult<T> extends GroupSnapshot<T> {
  errors: string[];
}

export interface SyncListOptions<T> extends ListSnapshot<T> {
  getId: (item: T) => string | undefined;
  toPayload: (item: T) => object;
  upsertMany: (items: T[]) => Promise<ApiResponse<T[]>>;
  deleteMany: (ids: string[]) => Promise<ApiResponse<unknown>>;
}

// Syncs a list with one bulk delete and one bulk upsert. A row is upserted
// when it is new or its payload differs from the saved one. The upsert returns
// the full saved list, which becomes both the new saved and current state.
export async function syncList<T>({
  saved,
  current,
  getId,
  toPayload,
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
    return !savedItem || !isShallowEqual(toPayload(savedItem), toPayload(item));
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

// Turns { educations: result, certifications: result } into
// { saved: { educations, certifications }, current: { ... }, errors }.
export function combineSyncResults<
  R extends Record<string, SyncListResult<unknown>>,
>(results: R): SyncGroupResult<{ [K in keyof R]: R[K]["saved"] }> {
  const saved: Record<string, unknown> = {};
  const current: Record<string, unknown> = {};
  const errors: SyncGroupResult<unknown>["errors"] = [];

  for (const [key, result] of Object.entries(results)) {
    saved[key] = result.saved;
    current[key] = result.current;
    errors.push(...result.errors);
  }

  return {
    saved: saved as { [K in keyof R]: R[K]["saved"] },
    current: current as { [K in keyof R]: R[K]["current"] },
    errors,
  };
}
