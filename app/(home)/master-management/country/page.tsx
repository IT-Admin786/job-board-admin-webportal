"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { getCountries } from "@/lib/api/master-management/countries";
import { CountryListHeader } from "./country-list-header";
import { CountryListTable } from "./country-list-table";

function CountryPage() {
  const search = useSearchParams().get("search") ?? "";

  const { data: countries = [] } = useQuery({
    queryKey: ["countries", search],
    queryFn: async () => (await getCountries({ search })).data ?? [],
  });

  return (
    <div className="p-4 border-t text-foreground bg-background">
      <CountryListHeader />
      <CountryListTable countriesData={countries} />
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <CountryPage />
    </Suspense>
  );
}
