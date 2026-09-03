import { CityList } from "@/app/(home)/master-management/city/city-list";

import { getCities } from "@/lib/api/master-management/city/city";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}
export default async function Page({ searchParams }: PageProps) {
  const { search } = await searchParams;
  const response = await getCities({ search });

  return <CityList citiesData={response.data || []} />;
}
