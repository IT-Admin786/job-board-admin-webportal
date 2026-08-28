import { SchoolTypeList } from "@/app/(home)/district-and-school/school-types/school-types-list";

import { getSchoolTypes } from "@/lib/api/district-and-school/school-types/school-types";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getSchoolTypes({ search, page, limit });

  return <SchoolTypeList response={response} />;
}
