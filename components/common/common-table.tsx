import { flexRender, RowData, Table as TableType } from "@tanstack/react-table";

import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CommonTableProps<T extends RowData> {
  table: TableType<T>;
  isLoading?: boolean;
}

export function CommonTable<T extends RowData>({
  table,
  isLoading,
}: CommonTableProps<T>) {
  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              return (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              );
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={row.getIsSelected() && "selected"}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={table.getAllColumns().length}
              className="h-24 text-center"
            >
              {isLoading ? <CommonTableLoadingState /> : "No results"}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}

function CommonTableLoadingState() {
  return (
    <div className="w-full h-full flex gap-2 items-center justify-center">
      <Spinner className="size-6" />
    </div>
  );
}
