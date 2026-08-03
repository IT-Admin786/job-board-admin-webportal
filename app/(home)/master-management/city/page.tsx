import { CitiesListHeader } from "@/app/(home)/master-management/city/city-list-header";
import { CityListTable } from "@/app/(home)/master-management/city/city-list-table";

import { getCities } from "@/lib/api/master-management/city/city";
import { debugLog } from "@/lib/utils/common";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}
export default async function Page({ searchParams }: PageProps) {
  const { search } = await searchParams;
  const response = await getCities({ search });
  debugLog.info("Cities response", response);
  return (
    <>
      <CitiesListHeader />
      <CityListTable citiesData={response.data || []} />
    </>
  );
}
