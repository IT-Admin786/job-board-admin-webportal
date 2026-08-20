"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

import { CommonTable, TableHeader } from "@/components/common";
import { CountryModal } from "@/app/(home)/master-management/country/country-modal";

import { CountriesData, Country } from "@/lib/schemas";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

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

export function CountryList({ countriesData }: CountryListTableProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { setParams } = useQueryParams();

  const handleClose = () => {
    setIsOpen(false);
  };

  const table = useTable<Country>(countriesData, columns);
  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add country"
        subtitle="Manage Country here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />
      <CommonTable<Country> table={table} />
      <CountryModal isOpen={isOpen} onClose={handleClose} />
    </div>
  );
}
