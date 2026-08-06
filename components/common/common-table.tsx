import { flexRender, RowData, Table as TableType } from "@tanstack/react-table";
import { TriangleAlert } from "lucide-react";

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
  errorMessage?: string;
}

export function CommonTable<T extends RowData>({
  table,
  isLoading,
  errorMessage,
}: CommonTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-lg border">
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
                {isLoading ? (
                  <CommonTableLoadingState />
                ) : errorMessage ? (
                  <TableError message={errorMessage} />
                ) : (
                  "No results"
                )}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

interface TableErrorProps {
  message: string;
}

function TableError({ message }: TableErrorProps) {
  return (
    <div className="flex gap-2 items-center justify-center">
      <TriangleAlert size={20} /> {message}
    </div>
  );
}

function CommonTableLoadingState() {
  return (
    <div className="w-full h-full flex gap-2 items-center justify-center">
      <Spinner className="size-6" />
    </div>
  );
}
