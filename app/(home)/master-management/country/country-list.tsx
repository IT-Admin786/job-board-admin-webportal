"use client";

import { useTable } from "@/hooks/use-table";
import { ColumnDef } from "@tanstack/react-table";
import { Plus } from "lucide-react";
import { useState } from "react";

import { CommonTable } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  CountriesData,
  Country,
} from "@/lib/schemas/master-management/countries/country-schemas";
import { CountryModal } from "./country-modal";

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
type CountryListProps = {
  countriesData: CountriesData;
};

const CountryList = ({ countriesData }: CountryListProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const table = useTable<Country>(countriesData, columns);

  const handleClose = () => setIsOpen(false);

  return (
    <>
      <div className="p-4 md:p-8 text-foreground bg-background">
        <div className="flex justify-between gap-4 md:gap-6 p-4 md:p-8 text-foreground">
          <Input type="text" placeholder="Country Name" className="w-1/2 p-5" />
          <Button
            size="lg"
            variant="default"
            className="font-semibold rounded-sm cursor-pointer h-10"
            onClick={() => setIsOpen(true)}
          >
            Add Country
            <Plus className="size-4" />
          </Button>
        </div>

        <div className="overflow-hidden rounded-md border">
          <CommonTable<Country> table={table} />
        </div>
      </div>
      <CountryModal isOpen={isOpen} onClose={handleClose} />
    </>
  );
};

export { CountryList };
