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
