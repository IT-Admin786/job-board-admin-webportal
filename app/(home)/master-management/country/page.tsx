import { CountryList } from "@/app/(home)/master-management/country/country-list";

import { getCountries } from "@/lib/api/master-management/countries/countries";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
    status?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status } = await searchParams;
  const response = await getCountries({ search, page, limit, status });

  return <CountryList response={response} />;
}
