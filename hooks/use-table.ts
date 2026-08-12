import {
  ColumnDef,
  getCoreRowModel,
  OnChangeFn,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

export function useTable<T>(
  data: T[],
  columns: ColumnDef<T>[],
  sorting?: SortingState,
  setSortingState?: OnChangeFn<SortingState>,
) {
  // eslint-disable-next-line react-hooks/incompatible-library
  return useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: {
      sorting,
    },
    onSortingChange: setSortingState,
  });
}
