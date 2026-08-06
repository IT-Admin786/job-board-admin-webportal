import { CountryListHeader } from "@/app/(home)/master-management/country/country-list-header";
import { CountryListTable } from "@/app/(home)/master-management/country/country-list-table";

import { getCountries } from "@/lib/api/master-management/countries/countries";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search } = await searchParams;
  const response = await getCountries({ search });

  return (
    <div className="p-4 border-t text-foreground bg-background">
      <CountryListHeader />
      <CountryListTable countriesData={response.data || []} />
    </div>
  );
}
