"use client";

import { useTable } from "@/hooks/use-table";
import { ColumnDef } from "@tanstack/react-table";

import { CommonTable } from "@/components/common";

import { CountriesData, Country } from "@/lib/schemas";

const columns: ColumnDef<Country>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "iso2Code",
    header: "ISO2 Code",
  },
  {
    accessorKey: "iso3Code",
    header: "ISO3 Code",
  },
  {
    accessorKey: "phoneCode",
    header: "Phone Code",
  },
  {
    accessorKey: "currencyCode",
    header: "Currency Code",
  },
];

type CountryListTableProps = {
  countriesData: CountriesData;
};

export function CountryListTable({ countriesData }: CountryListTableProps) {
  const table = useTable<Country>(countriesData, columns);

  return (
    <div className="overflow-hidden rounded-md border">
      <CommonTable<Country> table={table} />
    </div>
  );
}
