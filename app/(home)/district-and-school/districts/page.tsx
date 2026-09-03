import { DistrictList } from "@/app/(home)/district-and-school/districts/district-list";

import { getDistricts } from "@/lib/api/district-and-school/districts/districts";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getDistricts({ search, page, limit });

  return <DistrictList response={response} />;
}
