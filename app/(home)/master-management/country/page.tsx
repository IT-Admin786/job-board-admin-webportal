import { CountryList } from "@/app/(home)/master-management/country/country-list";

import { getCountries } from "@/lib/api/master-management/countries/countries";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search } = await searchParams;
  const response = await getCountries({ search });

  return <CountryList countriesData={response.data || []} />;
}
