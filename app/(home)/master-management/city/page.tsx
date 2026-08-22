import { CityList } from "@/app/(home)/master-management/city/city-list";

import { getCities } from "@/lib/api/master-management/city/city";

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
  const response = await getCities({ search, page, limit, status });

  return <CityList response={response} />;
}
